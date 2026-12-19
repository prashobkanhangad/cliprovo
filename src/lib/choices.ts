import { services } from "@/data/catalog";

export const serviceNames = [
  ...services.map((s) => s.name),
  "Multiple services / Not sure yet",
];
export const frequencies = [
  "One project",
  "Weekly",
  "Every two weeks",
  "Monthly",
  "As needed",
];
export const statuses = [
  "New",
  "Contacted",
  "In Discussion",
  "Converted",
  "Closed",
] as const;
export const utmFields = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "utm_source_platform",
  "utm_creative_format",
  "utm_marketing_tactic",
] as const;
