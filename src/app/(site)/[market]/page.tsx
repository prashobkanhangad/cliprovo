import { notFound } from "next/navigation";
import { Intro, Schema, site, meta } from "@/components/Page";
import {
  CTASection,
  SectionTitle,
  Services,
  Enquire,
} from "@/components/Sections";
import { services } from "@/data/catalog";
import { FAQSection } from "@/components/FAQSection";
import { marketFAQs } from "@/data/faqs";

const markets = [
  {
    market: "video-editing-services-usa",
    country: "United States",
    faq: marketFAQs.US,
    locale: "en_US",
    image: "city",
    title: "Video Editing Services in the USA",
    copy: "Remote video editing for US creators, marketing teams and businesses. Plan your next launch with US English captions and reviews scheduled in your time zone.",
    info: [
      [
        "Plan around your release",
        "Tell us the publish date, city or time zone and who signs off. For a Friday morning release in New York with a reviewer in Los Angeles, we plan a separate Pacific Time feedback window before export.",
      ],
      [
        "Make versions for each channel",
        "A webinar can become a full YouTube replay, short LinkedIn clips for your sales team and vertical ads. Send your media plan so we can confirm run times and framing before the first cut.",
      ],
      [
        "Localize on-screen details",
        "Share approved US product names, state abbreviations and dates. We check spelling, captions and month-first dates against your style guide, and confirm required sponsor disclosures with your team.",
      ],
    ],
    picks: [
      "youtube-video-editing",
      "promotional-video-editing",
      "podcast-video-editing",
    ],
  },
  {
    market: "video-editing-services-uk",
    country: "United Kingdom",
    faq: marketFAQs.GB,
    locale: "en_GB",
    image: "london",
    title: "Video Editing Services in the UK",
    copy: "Remote post-production for UK businesses, agencies and content creators. Get clear dialogue, carefully matched colour and subtitles written in British English.",
    info: [
      [
        "Schedule reviews in UK time",
        "Give us your preferred sign-off date and any bank holidays that affect your team. We schedule the rough cut and final delivery in London time, accounting for GMT and BST.",
      ],
      [
        "Prepare footage for the edit",
        "If your event was filmed at 25 or 50 fps alongside phone footage, send the original files. We check motion and audio sync before matching the master to your venue or platform specification.",
      ],
      [
        "Keep the language familiar",
        "For a training programme or a regional campaign, share your house style and the spelling of local place names. We check subtitles, day-first dates and the wording of calls to action before final sign-off.",
      ],
    ],
    picks: [
      "corporate-video-editing",
      "instagram-reels-editing",
      "motion-graphics",
    ],
  },
];
export const dynamicParams = false;
export const generateStaticParams = () =>
  markets.map(({ market }) => ({ market }));
async function data({ params }: PageProps<"/[market]">) {
  const { market } = await params;
  return markets.find((item) => item.market === market) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/[market]">) {
  const m = await data(props);
  return meta(`/${m.market}/`, m.title, m.copy, m.image, { locale: m.locale });
}
export default async function Market(props: PageProps<"/[market]">) {
  const m = await data(props);
  return (
    <div lang={m.locale.replace("_", "-")}>
      <Schema
        value={{
          "@type": "Service",
          name: m.title,
          provider: { "@id": site + "/#organization" },
          areaServed: { "@type": "Country", name: m.country },
          serviceType: "Video editing",
          description: m.copy,
        }}
      />
      <Intro
        trail={[[m.country, `/${m.market}/`]]}
        title={m.title}
        copy={m.copy}
        image={m.image}
      />
      <section className="wrap block-space cards">
        {m.info.map(([title, text]) => (
          <article key={title} className="panel p-7">
            <h2 className="text-2xl">{title}</h2>
            <p className="mt-4">{text}</p>
          </article>
        ))}
      </section>
      <section className="wrap block-space">
        <SectionTitle title="Editing Services" label={m.country}>
          <Enquire>Request a Free Consultation</Enquire>
        </SectionTitle>
        <Services
          items={services.filter((item) => m.picks.includes(item.slug))}
        />
      </section>
      <FAQSection label={m.country} questions={m.faq} />
      <CTASection />
    </div>
  );
}
