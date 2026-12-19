import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { database, hash } from "./db";
import { statuses, serviceNames } from "./choices";
import { countries } from "./countries";
import type { Lead } from "./enquiries";
import type { Filter } from "mongodb";

const cookie = "clip_admin";
export function configured() {
  return (
    !!process.env.ADMIN_USERNAME &&
    (process.env.ADMIN_PASSWORD?.length ?? 0) >= 16 &&
    !!process.env.MONGODB_URI
  );
}
function credentials(user: string, password: string) {
  return Buffer.from(hash(JSON.stringify([user, password])), "hex");
}
const sessionKey = (token: string) =>
  hash(
    JSON.stringify([
      token,
      process.env.ADMIN_USERNAME,
      process.env.ADMIN_PASSWORD,
    ]),
  );
export async function signIn(user: string, password: string) {
  if (
    !configured() ||
    !timingSafeEqual(
      credentials(user, password),
      credentials(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!),
    )
  )
    return false;
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 8 * 3600000);
  const { sessions } = await database();
  await sessions.insertOne({ _id: sessionKey(token), expires });
  const store = await cookies();
  store.set(cookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires,
  });
  return true;
}
export async function signedIn() {
  const token = (await cookies()).get(cookie)?.value;
  if (!token || !configured()) return false;
  const { sessions } = await database();
  return !!(await sessions.findOne({
    _id: sessionKey(token),
    expires: { $gt: new Date() },
  }));
}
export async function signOut() {
  const store = await cookies();
  const token = store.get(cookie)?.value;
  store.delete(cookie);
  if (token)
    await (await database()).sessions.deleteOne({ _id: sessionKey(token) });
}

export function filters(params: URLSearchParams) {
  const where: Filter<Lead> = {};
  const q = params.get("q")?.trim().slice(0, 100);
  const country = params.get("country"),
    service = params.get("service");
  const status = statuses.find((s) => s === params.get("status"));
  if (country && countries.includes(country)) where.country = country;
  if (service && serviceNames.includes(service)) where.service = service;
  if (status) where.status = status;
  if (q) {
    const term = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    where.$or = [
      { _id: term },
      { name: term },
      { email: term },
      { company: term },
      { description: term },
      { notes: term },
    ];
  }
  return where;
}
