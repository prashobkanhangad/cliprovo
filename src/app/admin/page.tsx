import Link from "next/link";
import { Download, LogOut, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/Footer";
import { configured, filters, signedIn } from "@/lib/admin";
import { countries } from "@/lib/countries";
import { statuses, serviceNames } from "@/lib/choices";
import { fields, labels, type Lead } from "@/lib/enquiries";
import { database } from "@/lib/db";
import { login, logout, resend, save } from "./actions";

export const metadata = {
  title: "Enquiries | cliprovo Admin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

function Login({ error }: { error: boolean }) {
  return (
    <main className="wrap py-20 max-w-md space-y-8">
      <Logo />
      <form action={login} className="panel p-7 space-y-5">
        <LockKeyhole className="accent" />
        <h1 className="text-3xl">Admin sign in</h1>
        {!configured() ? (
          <p>Admin sign-in is not configured.</p>
        ) : (
          <>
            <label>
              Username
              <input name="username" required autoComplete="username" />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </label>
            {error && (
              <p role="alert">
                Sign-in failed. Check your details or try again later.
              </p>
            )}
            <button className="btn" type="submit">
              Sign in
            </button>
          </>
        )}
      </form>
    </main>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <details className="panel p-5 [overflow-wrap:anywhere]">
      <summary className="cursor-pointer grid items-center gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
        <span>
          <strong>{lead.name}</strong>
          <small className="block text-slate-400">{lead.email}</small>
        </span>
        <span>
          {lead.service}
          <small className="block text-slate-400">{lead.country}</small>
        </span>
        <span className="text-sm">
          {lead._id}
          <small className="block text-slate-400">
            {lead.createdAt.toISOString().replace("T", " ").slice(0, 16)} UTC
          </small>
        </span>
        <span className="accent font-semibold">
          {lead.status} · View
          {(lead.adminMail !== "sent" || lead.customerMail !== "sent") && (
            <small className="block text-amber-200">Email outstanding</small>
          )}
        </span>
      </summary>
      <div className="mt-6 border-t border-white/10 pt-6 grid gap-8 md:grid-cols-2">
        <dl className="space-y-3">
          {fields
            .filter((k) => lead[k])
            .map((k) => (
              <div key={k}>
                <dt className="text-slate-400 text-sm">{labels[k]}</dt>
                <dd className="whitespace-pre-wrap">
                  {k === "email" ? (
                    <a href={`mailto:${lead.email}`}>{lead.email}</a>
                  ) : (
                    lead[k]
                  )}
                </dd>
              </div>
            ))}
          {Object.entries(lead.utm).map(([k, v]) => (
            <div key={k}>
              <dt className="text-slate-400 text-sm">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-5">
          <form action={save} className="space-y-5">
            <input type="hidden" name="id" value={lead._id} />
            <label>
              Status
              <select name="status" defaultValue={lead.status}>
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Internal notes
              <textarea
                name="notes"
                rows={6}
                maxLength={8000}
                defaultValue={lead.notes}
              />
            </label>
            <button className="btn">Save changes</button>
          </form>
          <p>
            Admin email: {lead.adminMail} · Acknowledgement: {lead.customerMail}
          </p>
          {(lead.adminMail !== "sent" || lead.customerMail !== "sent") && (
            <form action={resend}>
              <input type="hidden" name="id" value={lead._id} />
              <button className="text-link accent">
                Retry unsent notifications
              </button>
            </form>
          )}
        </div>
      </div>
    </details>
  );
}

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const query = await searchParams;
  if (!(await signedIn())) return <Login error={!!query.error} />;
  const params = new URLSearchParams();
  for (const k of ["q", "country", "service", "status"])
    if (typeof query[k] === "string") params.set(k, query[k]);
  const { leads } = await database();
  const filter = filters(params);
  const count = await leads.countDocuments(filter);
  const pageSize = 20;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  const page = Math.max(
    1,
    Math.min(pages, Math.floor(Number(query.page)) || 1),
  );
  const records = await leads
    .find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .toArray();
  return (
    <main className="wrap py-10 space-y-8">
      <div className="flex justify-between">
        <Logo />
        <form action={logout}>
          <button className="text-link">
            Sign out <LogOut />
          </button>
        </form>
      </div>
      <div className="flex items-center justify-between flex-wrap gap-5">
        <h1 className="text-4xl">Enquiries ({count})</h1>
        <a className="btn outline-btn" href={`/admin/export/?${params}`}>
          <Download />
          Export CSV
        </a>
      </div>
      <form
        action="/admin/"
        method="get"
        className="grid gap-4 items-end sm:grid-cols-2 lg:grid-cols-4"
      >
        <label>
          Search
          <input
            name="q"
            type="search"
            maxLength={100}
            defaultValue={params.get("q") || ""}
          />
        </label>
        {Object.entries({
          country: countries,
          service: serviceNames,
          status: statuses,
        }).map(([key, options]) => (
          <label key={key}>
            <span className="capitalize">{key}</span>
            <select name={key} defaultValue={params.get(key) || ""}>
              <option value="">All</option>
              {options.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        ))}
        <div className="flex gap-5">
          <button className="btn">Filter</button>
          <Link href="/admin/" className="text-link">
            Clear
          </Link>
        </div>
      </form>
      <section className="space-y-3" aria-label="Results">
        {!count && <p>No matching enquiries.</p>}
        {records.map((lead) => (
          <LeadCard key={lead._id} lead={lead} />
        ))}
      </section>
      <nav aria-label="Pagination" className="flex gap-6">
        {page > 1 && (
          <Link href={`/admin/?${params}&page=${page - 1}`}>Previous</Link>
        )}
        Page {page} of {pages}
        {page < pages && (
          <Link href={`/admin/?${params}&page=${page + 1}`}>Next</Link>
        )}
      </nav>
    </main>
  );
}
