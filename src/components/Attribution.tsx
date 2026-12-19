"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { utmFields } from "@/lib/choices";

const key = "clipprovo-source";
type Source = {
  landingPage: string;
  servicePage?: string;
  utm: Record<string, string>;
};

function current(): Source {
  const query = new URLSearchParams(location.search);
  const utm = Object.fromEntries(
    utmFields
      .filter((field) => query.has(field))
      .map((field) => [field, query.get(field)!.slice(0, 200)]),
  );
  return { landingPage: location.pathname, utm };
}
export function attribution(): Source {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? "null") ?? current();
  } catch {
    return current();
  }
}
export function Attribution() {
  const path = usePathname();
  useEffect(() => {
    const source = attribution();
    if (path.startsWith("/services/") && path !== "/services/")
      source.servicePage = path;
    const { utm } = current();
    if (Object.keys(utm).length) source.utm = utm;
    try {
      sessionStorage.setItem(key, JSON.stringify(source));
    } catch {
      /* Private browsing may disable storage. */
    }
  }, [path]);
  return null;
}
