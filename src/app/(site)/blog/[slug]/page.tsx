import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, author, blogPath, readingTime } from "@/data/blog";
import { servicePath, services } from "@/data/catalog";
import { Breadcrumbs, Schema, site, meta } from "@/components/Page";
import { CTASection } from "@/components/Sections";
import { FAQSection } from "@/components/FAQSection";

export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
async function read({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return articles.find((post) => post.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/blog/[slug]">) {
  const post = await read(props);
  return meta(blogPath(post), post.title, post.intro, post.image, {
    draft: !post.published,
    article: true,
  });
}
export default async function BlogPost(props: PageProps<"/blog/[slug]">) {
  const post = await read(props);
  const related = articles
    .filter((a) => a !== post)
    .sort(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    );
  return (
    <>
      <Breadcrumbs
        trail={[
          ["Blog", "/blog/"],
          [post.title, blogPath(post)],
        ]}
      />
      <Schema
        value={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.intro,
          articleSection: post.category,
          mainEntityOfPage: site + blogPath(post),
          image: site + `/media/${post.image}.webp`,
          author: {
            "@type": "Organization",
            name: author,
            url: site + "/about/",
          },
          publisher: { "@id": site + "/#organization" },
          datePublished: post.published,
          creativeWorkStatus: post.published ? "Published" : "Draft",
        }}
      />
      <article className="wrap reading">
        <div className="eyebrow">{post.category}</div>
        <h1>{post.title}</h1>
        <p>
          By {author} · {readingTime(post)} min read
        </p>
        {!post.published && (
          <p className="panel p-5 accent">
            Sample draft · Awaiting editorial review. Not a published guide.
          </p>
        )}
        <p>{post.intro}</p>
        {post.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p>
          Explore{" "}
          <Link href={servicePath(post.service)}>
            {services.find((s) => s.slug === post.service)?.name}
          </Link>
          .
        </p>
        <h2>Related articles</h2>
        {related.slice(0, 2).map((a) => (
          <p key={a.slug}>
            <Link href={blogPath(a)}>{a.title}</Link>
            {!a.published && " · Draft"}
          </p>
        ))}
      </article>
      <FAQSection
        label={post.category}
        questions={post.faq}
        service={post.service}
      />
      <CTASection slug={post.service} />
    </>
  );
}
