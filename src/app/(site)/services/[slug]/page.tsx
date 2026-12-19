import { notFound } from "next/navigation";
import { services, servicePath } from "@/data/catalog";
import { servicePages } from "@/data/services";
import { FAQSection } from "@/components/FAQSection";
import { Intro, meta, Schema, site, VideoSchema } from "@/components/Page";
import {
  Benefits,
  CTASection,
  Enquire,
  SectionTitle,
  Services,
  Workflow,
} from "@/components/Sections";
import { Portfolio } from "@/components/Showcase";

export const dynamicParams = false;
export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));
async function content({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return servicePages.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const s = await content(props);
  return meta(servicePath(s.slug), s.title, s.lead, s.image);
}
export default async function ServicePage(
  props: PageProps<"/services/[slug]">,
) {
  const s = await content(props);
  const path = servicePath(s.slug);
  return (
    <>
      <Schema
        value={{
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.lead,
          url: site + path,
          areaServed: "Worldwide",
          provider: { "@id": site + "/#organization" },
        }}
      />
      <Intro
        trail={[
          ["Services", "/services/"],
          [s.name, path],
        ]}
        title={s.title}
        copy={s.lead}
        slug={s.slug}
        image={s.image}
      />
      <section className="wrap block-space split">
        <div>
          <h2>{s.focus}</h2>
          <p className="mt-5">{s.body}</p>
        </div>
        <div className="panel p-8">
          <h3>What you get</h3>
          <Benefits items={s.benefits} />
        </div>
      </section>
      <section className="wrap block-space">
        <SectionTitle label="Portfolio" title="Explore the Style">
          <Enquire slug={s.slug} />
        </SectionTitle>
        <VideoSchema ids={s.samples} />
        <Portfolio service={s.slug} ids={s.samples} />
      </section>
      <Workflow details={s.workflow} slug={s.slug} />
      <FAQSection label={s.name} questions={s.faq} service={s.slug} />
      <section className="wrap block-space">
        <SectionTitle label="Explore more" title="Related Services" />
        <Services
          items={services.filter((item) => s.related.includes(item.slug))}
        />
      </section>
      <CTASection slug={s.slug} />
    </>
  );
}
