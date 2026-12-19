"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { configured, signedIn, signIn, signOut } from "@/lib/admin";
import { database, permitted, sourceKey } from "@/lib/db";
import { statuses } from "@/lib/choices";
import { notify } from "@/lib/mail";

export async function login(form: FormData) {
  let ok = false;
  try {
    if (
      configured() &&
      (await permitted(`login:${sourceKey(await headers())}`, 10))
    ) {
      ok = await signIn(
        String(form.get("username")),
        String(form.get("password")),
      );
    }
  } catch {
    console.error("Admin sign-in unavailable");
  }
  redirect(ok ? "/admin/" : "/admin/?error=login");
}
export async function logout() {
  await signOut();
  redirect("/admin/");
}
const id = z.string().regex(/^CP-[A-F0-9]{16}$/);
export async function save(form: FormData) {
  if (!(await signedIn())) redirect("/admin/");
  const data = z
    .object({
      id,
      status: z.enum(statuses),
      notes: z.string().trim().max(8000),
    })
    .parse(Object.fromEntries(form));
  const { leads } = await database();
  await leads.updateOne(
    { _id: data.id },
    { $set: { status: data.status, notes: data.notes } },
  );
  revalidatePath("/admin/");
}
export async function resend(form: FormData) {
  if (!(await signedIn())) redirect("/admin/");
  const { leads } = await database();
  const lead = await leads.findOne({ _id: id.parse(form.get("id")) });
  if (lead) await notify(lead);
  revalidatePath("/admin/");
}
