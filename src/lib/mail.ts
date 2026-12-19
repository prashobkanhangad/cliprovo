import "server-only";
import { Resend } from "resend";
import { site } from "./site";
import { database } from "./db";
import { fields, labels, type Lead, type MailState } from "./enquiries";

export async function notify(lead: Lead) {
  const { RESEND_API_KEY, RESEND_FROM, ADMIN_EMAIL } = process.env;
  const { leads } = await database();
  const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;
  async function deliver(field: "adminMail" | "customerMail") {
    if (lead[field] === "sent") return;
    let state: MailState = "failed";
    try {
      if (!resend || !ADMIN_EMAIL || !RESEND_FROM)
        throw new Error("Email configuration missing");
      const message =
        field === "adminMail"
          ? {
              to: ADMIN_EMAIL,
              replyTo: lead.email,
              subject: `New cliprovo enquiry · ${lead._id}`,
              text: [
                lead._id,
                lead.createdAt.toISOString(),
                ...fields.map((k) => `${labels[k]}: ${lead[k] || "—"}`),
                ...Object.entries(lead.utm).map(([k, v]) => `${k}: ${v}`),
                `${site}/admin/`,
              ].join("\n"),
            }
          : {
              to: lead.email,
              replyTo: ADMIN_EMAIL,
              subject: `cliprovo received your brief · ${lead._id}`,
              text: `Thank you for contacting cliprovo.\n\nYour enquiry reference is ${lead._id}. We’ll review your project requirements and follow up by email. You can reply here with any further details.\n\ncliprovo\n${site}/`,
            };
      const result = await resend.emails.send(
        { from: RESEND_FROM, ...message },
        { idempotencyKey: `${lead._id}-${field}` },
      );
      if (result.error || !result.data?.id)
        throw new Error("Email not accepted");
      state = "sent";
    } catch {
      console.error("Email delivery failed", lead._id, field);
    }
    await leads.updateOne(
      { _id: lead._id, [field]: { $ne: "sent" } },
      { $set: { [field]: state } },
    );
  }
  await Promise.all([deliver("adminMail"), deliver("customerMail")]);
}
