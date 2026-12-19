import "server-only";
import { z } from "zod";
import { countries } from "./countries";
import { frequencies, serviceNames, statuses, utmFields } from "./choices";

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[^\r\n]*$/);
const optional = (max: number) => line(max).default("");
const link = z
  .union([z.literal(""), z.url({ protocol: /^https?$/ }).max(1500)])
  .optional()
  .default("");
const path = z
  .string()
  .max(350)
  .regex(/^\/[a-z0-9/-]*$/i);
export const enquirySchema = z.object({
  requestId: z.uuid(),
  name: line(100).min(2),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  country: z.enum(countries),
  service: z.enum(serviceNames),
  description: z.string().trim().min(10).max(5000),
  company: optional(150),
  website: link,
  reference: link,
  duration: optional(80),
  delivery: z.union([z.literal(""), z.iso.date()]).default(""),
  frequency: z.enum(["", ...frequencies]).default(""),
  fax: z.literal("").optional(),
  landingPage: path.default("/contact/"),
  servicePage: path.optional(),
  utm: z.partialRecord(z.enum(utmFields), line(200)).default({}),
});
export type MailState = "pending" | "sent" | "failed";
export type Lead = Omit<z.infer<typeof enquirySchema>, "fax"> & {
  _id: string;
  createdAt: Date;
  status: (typeof statuses)[number];
  notes: string;
  adminMail: MailState;
  customerMail: MailState;
};
export const labels = {
  name: "Full name",
  email: "Email",
  country: "Country",
  service: "Service",
  description: "Project description",
  company: "Company",
  website: "Website",
  reference: "Video reference",
  duration: "Duration",
  delivery: "Requested delivery",
  frequency: "Frequency",
  landingPage: "Landing page",
  servicePage: "Service page",
};
export const fields = Object.keys(labels) as (keyof typeof labels)[];
