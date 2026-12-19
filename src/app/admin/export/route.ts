import { filters, signedIn } from "@/lib/admin";
import { utmFields } from "@/lib/choices";
import { database } from "@/lib/db";
import { fields, labels } from "@/lib/enquiries";

function row(values: (string | undefined)[]) {
  return (
    values
      .map((value) => {
        const raw = value ?? "";
        const safe = /^\s*[=+@-]|^[\t\r\n]/.test(raw) ? "'" + raw : raw;
        return `"${safe.replaceAll('"', '""')}"`;
      })
      .join(",") + "\r\n"
  );
}
export async function GET(request: Request) {
  if (!(await signedIn())) return new Response(null, { status: 401 });
  const { leads } = await database();
  const cursor = leads
    .find(filters(new URL(request.url).searchParams))
    .sort({ createdAt: -1 });
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(
          "\uFEFF" +
            row([
              "ID",
              "Submitted",
              ...fields.map((k) => labels[k]),
              ...utmFields,
              "Status",
              "Notes",
              "Admin email",
              "Customer email",
            ]),
        ),
      );
    },
    async pull(controller) {
      const lead = await cursor.next();
      if (!lead) {
        controller.close();
        return;
      }
      controller.enqueue(
        encoder.encode(
          row([
            lead._id,
            lead.createdAt.toISOString(),
            ...fields.map((k) => lead[k]),
            ...utmFields.map((k) => lead.utm[k]),
            lead.status,
            lead.notes,
            lead.adminMail,
            lead.customerMail,
          ]),
        ),
      );
    },
    async cancel() {
      await cursor.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cliprovo-enquiries.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
