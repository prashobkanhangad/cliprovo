import type { MetadataRoute } from "next";
import { articles, blogPath } from "@/data/blog";
import { servicePath, services } from "@/data/catalog";
import { site } from "@/components/Page";

export default function sitemap(): MetadataRoute.Sitemap {
  const published = articles.filter((post) => post.published);
  const paths = [
    "/",
    "/services/",
    "/about/",
    "/contact/",
    "/portfolio/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/video-editing-services-usa/",
    "/video-editing-services-uk/",
    ...services.map((s) => servicePath(s.slug)),
  ];
  if (published.length) paths.push("/blog/", ...published.map(blogPath));
  return paths.map((path) => ({ url: site + path }));
}
