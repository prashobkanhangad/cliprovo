import "server-only";
import { createHash } from "node:crypto";
import { MongoClient } from "mongodb";
import type { Lead } from "./enquiries";

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MongoDB configuration");
  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });
  try {
    const db = (await client.connect()).db(
      process.env.MONGODB_DB || "clipprovo",
    );
    const leads = db.collection<Lead>("enquiries");
    const limits = db.collection<{ _id: string; hits: number; expires: Date }>(
      "limits",
    );
    const sessions = db.collection<{ _id: string; expires: Date }>(
      "adminSessions",
    );
    await Promise.all([
      leads.createIndex({ requestId: 1 }, { unique: true }),
      leads.createIndex({ createdAt: -1 }),
      leads.createIndex({ country: 1, service: 1 }),
      limits.createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
      sessions.createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
    ]);
    return { leads, limits, sessions };
  } catch (error) {
    await client.close();
    throw error;
  }
}
const cache = globalThis as typeof globalThis & {
  clipDB?: ReturnType<typeof connect>;
};
export function database() {
  return (cache.clipDB ??= connect().catch((error) => {
    delete cache.clipDB;
    throw error;
  }));
}
export function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

// Only trust a client-address header if the hosting proxy overwrites it.
export function sourceKey(headers: Headers) {
  const name = process.env.TRUSTED_IP_HEADER;
  return name ? headers.get(name)?.split(",")[0].trim() || "shared" : "shared";
}
export async function permitted(key: string, max: number) {
  const { limits } = await database();
  const interval = 15 * 60 * 1000;
  const window = Math.floor(Date.now() / interval);
  const result = await limits.findOneAndUpdate(
    { _id: hash(`${key}:${window}`) },
    {
      $inc: { hits: 1 },
      $setOnInsert: { expires: new Date((window + 1) * interval) },
    },
    { upsert: true, returnDocument: "after" },
  );
  return !!result && result.hits <= max;
}
