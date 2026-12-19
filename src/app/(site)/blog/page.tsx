import Image from "next/image";
import Link from "next/link";
import {
  type Article,
  articles,
  author,
  blogPath,
  readingTime,
} from "@/data/blog";
import { Intro, meta } from "@/components/Page";
import { FAQSection } from "@/components/FAQSection";
import { blogFAQs } from "@/data/faqs";
import { CTASection } from "@/components/Sections";

const copy =
  "Practical guides for creators and marketing teams on planning a video, working with an editor and delivering for different platforms.";
export const metadata = meta(
  "/blog/",
  "Video Editing Blog & Guides",
  copy,
  "camera",
  { draft: !articles.some((item) => item.published) },
);

function BlogCard({ post }: { post: Article }) {
  return (
    <Link className="service panel" href={blogPath(post)}>
      <div className="aspect-video relative overflow-hidden">
        <Image
          src={`/media/${post.image}.webp`}
          alt={post.title}
          fill
          sizes="(min-width:1024px) 32vw, 90vw"
        />
      </div>
      <div className="p-6">
        <div className="eyebrow">
          {post.category}
          {!post.published && " · Sample draft"}
        </div>
        <h2 className="text-2xl">{post.title}</h2>
        <p className="mt-5">
          {author} · {readingTime(post)} min read
        </p>
      </div>
    </Link>
  );
}
export default function Page() {
  return (
    <>
      <Intro
        trail={[["Blog", "/blog/"]]}
        title="The Editing Blog"
        copy={copy}
      />
      <div className="wrap cards pb-20">
        {articles.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
      <FAQSection label="Using the guides" questions={blogFAQs} />
      <CTASection />
    </>
  );
}
