"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { services, servicePath, contactPath } from "@/data/catalog";

const links = ["Home", "Services", "Portfolio", "About", "Blog", "Contact"];
export function Header({ logo }: { logo: React.ReactNode }) {
  const pathname = usePathname();
  const contact = contactPath(
    services.find((item) => servicePath(item.slug) === pathname)?.slug,
  );
  const [mobile, toggle] = useState(false);
  const [submenu, expand] = useState(false);
  const header = useRef<HTMLElement>(null);
  function close() {
    toggle(false);
    expand(false);
  }
  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap flex items-center justify-between gap-4 h-full">
        {logo}
        <nav
          aria-label="Main"
          id="main-menu"
          className={mobile ? "expanded" : ""}
        >
          {links.map((label) => {
            const path = label === "Home" ? "/" : `/${label.toLowerCase()}/`;
            if (label === "Services")
              return (
                <div className="relative" key={label}>
                  <button
                    className={pathname.startsWith(path) ? "active" : ""}
                    aria-expanded={submenu}
                    onClick={() => expand(!submenu)}
                  >
                    Services <ChevronDown size={15} />
                  </button>
                  {submenu && (
                    <div className="dropdown panel">
                      <Link href="/services/">
                        All Services <ArrowUpRight size={16} />
                      </Link>
                      {services.map((item) => (
                        <Link key={item.slug} href={servicePath(item.slug)}>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            return (
              <Link
                key={label}
                aria-current={pathname === path ? "page" : undefined}
                href={label === "Contact" ? contact : path}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <Link className="btn ml-auto lg:ml-0" href={contact}>
          Get Started <ArrowUpRight />
        </Link>
        <button
          className="lg:hidden"
          onClick={() => toggle(!mobile)}
          aria-label="Toggle navigation"
          aria-controls="main-menu"
          aria-expanded={mobile}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
