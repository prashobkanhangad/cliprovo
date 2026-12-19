import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { services, servicePath } from "@/data/catalog";
import icon from "@/app/icon.svg";

export function Logo() {
  return (
    <Link className="logo" href="/">
      <Image src={icon} unoptimized width={44} height={44} alt="" />
      cliprovo
    </Link>
  );
}

export const email = process.env.CONTACT_EMAIL || "hello@clipprovo.com";
export const social = [
  ["Instagram", process.env.INSTAGRAM_URL],
  ["YouTube", process.env.YOUTUBE_URL],
  ["LinkedIn", process.env.LINKEDIN_URL],
].filter((pair): pair is [string, string] => !!pair[1]?.startsWith("https://"));

export function SocialLinks() {
  return (
    <div className="flex gap-4 flex-wrap">
      {social.map(([name, url]) => (
        <a key={name} href={url} className="text-link" rel="me">
          {name}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
export function WhatsAppContactButton() {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  return number && /^\d{7,15}$/.test(number) ? (
    <a className="text-link" href={`https://wa.me/${number}`}>
      <MessageCircle /> Message on WhatsApp
    </a>
  ) : null;
}

export function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1.4fr_1fr_1.4fr] pt-16 pb-12">
        <div className="space-y-6">
          <Logo />
          <p className="max-w-xs">
            Professional video editing for creators, brands and businesses
            worldwide.
          </p>
          <SocialLinks />
        </div>
        <div>
          <Link className="font-bold" href="/services/">
            Services
          </Link>
          {services.map((item) => (
            <Link key={item.slug} href={servicePath(item.slug)}>
              {item.name}
            </Link>
          ))}
        </div>
        <div>
          <strong>cliprovo</strong>
          {["About", "Portfolio", "Blog", "Contact"].map((label) => (
            <Link key={label} href={`/${label.toLowerCase()}/`}>
              {label}
            </Link>
          ))}
          <Link href="/#faq">FAQs</Link>
          <Link href="/video-editing-services-usa/">United States</Link>
          <Link href="/video-editing-services-uk/">United Kingdom</Link>
        </div>
        <div>
          <strong>Get in touch</strong>
          <a href={`mailto:${email}`}>{email}</a>
          <WhatsAppContactButton />
          <Link className="text-link accent" href="/contact/">
            Start Your Project <ArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="wrap flex flex-wrap gap-5 py-7 border-t border-white/10">
        <span className="mr-auto">© {new Date().getFullYear()} cliprovo</span>
        <Link href="/privacy-policy/">Privacy Policy</Link>
        <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
      </div>
    </footer>
  );
}
