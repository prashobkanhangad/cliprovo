import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { projects } from "@/data/catalog";
import { site } from "@/lib/site";
import { Enquire } from "./Sections";

export { site };
export function meta(
  path: string,
  title: string,
  description: string,
  image = "orbit",
  options: { draft?: boolean; article?: boolean; locale?: string } = {},
): Metadata {
  const full = `${title} | cliprovo`;
  const images = [{ url: `${site}/media/${image}.webp`, alt: title }];
  return {
    title: full,
    description,
    alternates: { canonical: site + path },
    openGraph: {
      title: full,
      description,
      url: site + path,
      images,
      siteName: "cliprovo",
      type: options.article ? "article" : "website",
      locale: options.locale,
    },
    twitter: { card: "summary_large_image", title: full, description, images },
    robots: options.draft ? { index: false, follow: true } : undefined,
  };
}

export function Schema({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function VideoSchema({ ids }: { ids?: string[] }) {
  return projects
    .filter((item) => item.published && (!ids || ids.includes(item.id)))
    .map((item) => (
      <Schema
        key={item.id}
        value={{
          "@type": "VideoObject",
          name: item.name,
          description: item.description,
          uploadDate: item.published,
          thumbnailUrl: `${site}/media/${item.image}.webp`,
          contentUrl: `${site}/media/${item.id}.mp4`,
          duration: `PT${item.seconds}S`,
        }}
      />
    ));
}

type Trail = [string, string][];
export function Breadcrumbs({ trail }: { trail: Trail }) {
  const items = [["Home", "/"], ...trail];
  return (
    <nav className="crumbs wrap" aria-label="Breadcrumb">
      <Schema
        value={{
          "@type": "BreadcrumbList",
          itemListElement: items.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: site + path,
          })),
        }}
      />
      {items.map(([name, path], i) =>
        i === items.length - 1 ? (
          <span key={path} aria-current="page">
            {name}
          </span>
        ) : (
          <Link key={path} href={path}>
            {name}
            <ChevronRight size={15} />
          </Link>
        ),
      )}
    </nav>
  );
}
export function Intro({
  trail,
  title,
  copy,
  image,
  slug,
  children,
}: {
  trail: Trail;
  title: string;
  copy: string;
  image?: string;
  slug?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs trail={trail} />
      <section className={`wrap intro ${image ? "split" : ""}`}>
        <div>
          <h1>{title}</h1>
          <p>{copy}</p>
          {children ?? <Enquire slug={slug} />}
        </div>
        {image && (
          <div className="page-image">
            <Image
              preload
              src={`/media/${image}.webp`}
              fill
              sizes="(max-width:760px) 90vw, 44vw"
              alt={title}
            />
          </div>
        )}
      </section>
    </>
  );
}
