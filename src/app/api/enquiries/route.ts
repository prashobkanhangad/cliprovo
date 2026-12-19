import { after } from "next/server";
import { randomUUID } from "node:crypto";
import { MongoServerError } from "mongodb";
import { database, permitted, sourceKey } from "@/lib/db";
import { enquirySchema, type Lead } from "@/lib/enquiries";
import { notify } from "@/lib/mail";

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });
const tooMany = () =>
  fail("Too many enquiries. Please try again in 15 minutes.", 429);

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "",
    bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 40000) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail("Expected JSON.", 415);
  const data = enquirySchema.safeParse(
    await readBody(request).catch(() => null),
  );
  if (!data.success) {
    const field = data.error.issues[0]?.path[0];
    const hint =
      field === "description"
        ? "Enter a project description of 10 to 5,000 characters."
        : field === "email"
          ? "Enter a valid email address."
          : field === "name"
            ? "Enter your full name."
            : field === "reference" || field === "website"
              ? "Links must start with http:// or https://."
              : "Check your details and try again.";
    return fail(hint, 400);
  }
  const input = data.data;
  delete input.fax;
  try {
    const { leads } = await database();
    const source = sourceKey(request.headers);
    if (!(await permitted(`submit:${source}`, source === "shared" ? 100 : 10)))
      return tooMany();
    const existing = () =>
      leads.findOne(
        { requestId: input.requestId, email: input.email },
        { projection: { _id: 1 } },
      );
    const previous = await existing();
    if (previous) return Response.json({ id: previous._id });
    if (!(await permitted(`email:${input.email}`, 3))) return tooMany();
    const lead: Lead = {
      ...input,
      _id: `CP-${randomUUID().replaceAll("-", "").slice(0, 16).toUpperCase()}`,
      createdAt: new Date(),
      status: "New",
      notes: "",
      adminMail: "pending",
      customerMail: "pending",
    };
    try {
      await leads.insertOne(lead);
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) {
        const saved = await existing();
        if (saved) return Response.json({ id: saved._id });
      }
      throw error;
    }
    // A notification outage must never make an accepted brief appear lost.
    after(async () => {
      await notify(lead).catch(() =>
        console.error("Notification job interrupted", lead._id),
      );
    });
    return Response.json({ id: lead._id }, { status: 201 });
  } catch {
    console.error("Enquiry storage unavailable");
    return fail(
      "The enquiry service is temporarily unavailable. Please try again later.",
      503,
    );
  }
}
