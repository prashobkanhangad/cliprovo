"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/catalog";
import { frequencies, serviceNames } from "@/lib/choices";
import { attribution } from "./Attribution";

export function EnquiryForm({
  countries,
  email,
}: {
  countries: string[];
  email: string;
}) {
  const selected = useSearchParams().get("service");
  const service = services.find((item) => item.slug === selected);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [id, setId] = useState("");
  const token = useRef("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setBusy(true);
    setError("");
    try {
      token.current ||= crypto.randomUUID();
      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          ...attribution(),
          requestId: token.current,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.id) {
        setError(
          result.error || "Unable to send the enquiry. Please try again.",
        );
        return;
      }
      setId(result.id);
      form.scrollIntoView({ block: "start" });
    } catch {
      setError(
        "We couldn’t confirm your submission. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (id)
    return (
      <section className="panel p-8" role="status">
        <CircleCheck size={40} className="accent mb-6" />
        <h2 className="text-3xl">Enquiry received</h2>
        <p className="my-5">
          Your reference is{" "}
          <strong className="text-white break-all">{id}</strong>. We’ll review
          your brief and follow up by email.
        </p>
        <Link href="/portfolio/" className="text-link">
          Explore Our Work <ArrowUpRight />
        </Link>
      </section>
    );
  return (
    <form
      className="panel enquiry grid sm:grid-cols-2 gap-5"
      onSubmit={submit}
      aria-busy={busy}
    >
      <div className="sm:col-span-2">
        <h2 className="text-3xl">Project enquiry</h2>
        <p className="mt-2">Fields marked * are required.</p>
      </div>
      <label>
        Full Name *
        <input
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
        />
      </label>
      <label>
        Email Address *
        <input
          name="email"
          autoComplete="email"
          required
          type="email"
          maxLength={254}
        />
      </label>
      <label>
        Country *
        <select
          name="country"
          autoComplete="country-name"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Select a country
          </option>
          {countries.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Type of Video Editing Required *
        <select
          name="service"
          key={selected}
          required
          defaultValue={service?.name ?? ""}
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceNames.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        Project Description *
        <textarea
          name="description"
          placeholder="Tell us about the footage, your audience and the edit you have in mind."
          minLength={10}
          maxLength={5000}
          rows={5}
          required
        />
      </label>
      <div hidden aria-hidden="true">
        <label>
          Leave blank
          <input name="fax" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      <h3 className="sm:col-span-2 mt-3">
        Additional details{" "}
        <small className="font-normal text-sm text-slate-400">(optional)</small>
      </h3>
      <label>
        Company / Brand Name
        <input name="company" autoComplete="organization" maxLength={150} />
      </label>
      <label>
        Website or YouTube Channel URL
        <input
          name="website"
          type="url"
          placeholder="https://"
          maxLength={1500}
        />
      </label>
      <label>
        Video Reference URL
        <input
          name="reference"
          type="url"
          maxLength={1500}
          placeholder="https://"
        />
      </label>
      <label>
        Approximate Video Duration
        <input name="duration" maxLength={80} placeholder="e.g. 5 minutes" />
      </label>
      <label>
        Expected Delivery Date
        <input name="delivery" type="date" />
      </label>
      <label>
        How Often Do You Need Editing?
        <select name="frequency" defaultValue="">
          <option value="">Select frequency</option>
          {frequencies.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </label>
      <div className="space-y-4 sm:col-span-2">
        <p>
          We’ll use these details to respond to your request.{" "}
          <Link href="/privacy-policy/">Privacy Policy</Link>
        </p>
        {error && (
          <p role="alert" className="text-rose-300">
            {error} You can also email <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
        <button className="btn" disabled={busy} type="submit">
          {busy ? (
            <>
              Sending… <LoaderCircle className="animate-spin" />
            </>
          ) : (
            <>
              Submit Enquiry <ArrowUpRight />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
