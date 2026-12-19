import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Captions,
  Check,
  CirclePlay,
  Clapperboard,
  Globe2,
  Headphones,
  Megaphone,
  MessagesSquare,
  MonitorPlay,
  SlidersHorizontal,
  Timer,
  Video,
  BriefcaseBusiness,
  Rocket,
} from "lucide-react";
import { contactPath, services, servicePath } from "@/data/catalog";

export function Enquire({
  children = "Discuss Your Project",
  slug,
}: {
  children?: React.ReactNode;
  slug?: string;
}) {
  return (
    <Link className="btn" href={contactPath(slug)}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}

export function SectionTitle({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <div>
        <div className="eyebrow">
          <AudioLines />
          {label}
        </div>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function ServiceCard({ item }: { item: (typeof services)[number] }) {
  return (
    <article className="panel service">
      <Link className="block" href={servicePath(item.slug)}>
        <div className="relative aspect-[2.1] overflow-hidden">
          <Image
            fill
            src={`/media/${item.image}.webp`}
            alt={`${item.name} sample`}
            sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 95vw"
          />
        </div>
        <h3 className="px-6 pt-6">{item.name}</h3>
      </Link>
      <p className="px-6 pt-3 pb-6 grow">{item.summary}</p>
      <div className="flex items-center justify-between mx-6 py-5 border-t border-white/10">
        <Link className="text-link" href={servicePath(item.slug)}>
          Learn More <ArrowRight />
        </Link>
        <Link className="text-link accent" href={contactPath(item.slug)}>
          Enquire <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

export function Services({ items = services }: { items?: typeof services }) {
  return (
    <div className="cards">
      {items.map((item) => (
        <ServiceCard key={item.slug} item={item} />
      ))}
    </div>
  );
}

const reasons = [
  [
    SlidersHorizontal,
    "Professional finishing",
    "We match color across cameras and balance voices against music and effects.",
  ],
  [
    Clapperboard,
    "Creative storytelling",
    "We build each cut around what you want the viewer to feel, learn or do next.",
  ],
  [
    Captions,
    "Attention to detail",
    "We check names, captions, transitions and framing before handing over the files.",
  ],
  [
    MessagesSquare,
    "Clear communication",
    "You get a point of contact and a clear way to share time-stamped notes.",
  ],
  [
    Timer,
    "Consistent delivery",
    "We agree on review dates and final formats before the edit begins.",
  ],
  [
    Globe2,
    "Global collaboration",
    "Shared folders and asynchronous feedback keep work moving across time zones.",
  ],
] as const;
export function WhyChoose() {
  return (
    <section className="wrap block-space">
      <SectionTitle label="The difference" title="Why Choose cliprovo?">
        <Enquire />
      </SectionTitle>
      <div className="cards">
        {reasons.map(([Icon, title, body]) => (
          <article className="panel p-7" key={title}>
            <Icon className="accent mb-7" size={28} />
            <h3>{title}</h3>
            <p className="mt-3">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  "Share Your Requirements",
  "Discuss Your Vision",
  "We Edit Your Video",
  "Review and Receive Your Final Video",
];
export function Workflow({
  details,
  slug,
}: {
  details?: string[];
  slug?: string;
}) {
  const copy = details ?? [
    "Send a brief, a reference and your ideal deadline.",
    "Align on the story, style and delivery schedule.",
    "We shape the footage, refine the sound and finish the visuals.",
    "Leave feedback on a private cut and receive your approved exports.",
  ];
  return (
    <section className="wrap block-space">
      <SectionTitle label="Our process" title="How It Works">
        <Enquire slug={slug}>Get Started</Enquire>
      </SectionTitle>
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {steps.map((step, i) => (
          <li key={step} className="pt-5 border-t border-white/15">
            <span className="accent font-mono block mb-5">0{i + 1}</span>
            <h3>{step}</h3>
            <p className="mt-3">{copy[i]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const clients = [
  [CirclePlay, "YouTube Creators"],
  [Video, "Content Creators"],
  [Headphones, "Podcasters"],
  [BriefcaseBusiness, "Businesses & Brands"],
  [Megaphone, "Marketing Agencies"],
  [Rocket, "Digital Entrepreneurs"],
] as const;
export function Clients() {
  return (
    <section className="wrap block-space">
      <SectionTitle label="Our clients" title="Who We Work With" />
      <div className="cards">
        {clients.map(([Icon, name]) => (
          <Link
            key={name}
            className="panel flex items-center p-6 gap-4 font-semibold"
            href="/contact/"
          >
            <Icon className="accent" />
            {name}
            <ArrowUpRight size={18} className="ml-auto" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CountrySection() {
  return (
    <section className="wrap block-space split">
      <div>
        <div className="eyebrow">
          <Globe2 />
          Worldwide collaboration
        </div>
        <h2>Trusted Video Editing Services</h2>
      </div>
      <div>
        <p>
          cliprovo is a remote editing partner for creators and teams in the{" "}
          <Link href="/video-editing-services-usa/">United States</Link>, the{" "}
          <Link href="/video-editing-services-uk/">United Kingdom</Link>,
          Canada, Australia and beyond. Share your footage from anywhere. We’ll
          plan the edit, agree on review times in your time zone and deliver
          files ready for your channels.
        </p>
        <Link className="text-link accent mt-6" href="/contact/">
          Request a Free Consultation <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export function Benefits({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 mt-6">
      {items.map((item) => (
        <li className="flex gap-3 items-start" key={item}>
          <Check className="accent shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CTASection({ slug }: { slug?: string }) {
  return (
    <section className="cta text-center">
      <div className="wrap">
        <MonitorPlay className="mx-auto accent mb-5" size={38} />
        <h2>Have a Video Project in Mind?</h2>
        <p className="my-6 mx-auto max-w-xl">
          Tell us what you&apos;re looking to create. Let&apos;s discuss how
          cliprovo can bring your vision to life.
        </p>
        <Enquire slug={slug}>Start Your Project</Enquire>
      </div>
    </section>
  );
}

export function TestimonialCard({
  quote,
  credit,
}: {
  quote: string;
  credit: string;
}) {
  return (
    <figure className="panel p-7">
      <blockquote>{quote}</blockquote>
      <figcaption className="mt-5 accent">{credit}</figcaption>
    </figure>
  );
}
