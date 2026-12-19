import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { FAQSection } from "@/components/FAQSection";
import { homeFAQs } from "@/data/faqs";
import {
  SectionTitle,
  CTASection,
  Clients,
  CountrySection,
  WhyChoose,
  Workflow,
  Services,
  Enquire,
} from "@/components/Sections";
import { Portfolio } from "@/components/Showcase";
import { meta, VideoSchema } from "@/components/Page";

export const metadata = meta(
  "/",
  "Video Editing Services for Creators & Brands",
  "Professional video editing for YouTube, short-form content, podcasts and brand films. Explore cliprovo’s work and request a free consultation worldwide.",
);

export default function Home() {
  return (
    <>
      <HeroSection />
      <VideoSchema />
      <CountrySection />
      <section className="wrap block-space">
        <SectionTitle label="What we do" title="Our Services">
          <Enquire />
        </SectionTitle>
        <Services />
      </section>
      <section id="portfolio" className="block-space wrap">
        <SectionTitle label="Selected work" title="Our Portfolio">
          <Link href="/portfolio/" className="text-link">
            View All Work <ArrowRight />
          </Link>
        </SectionTitle>
        <Portfolio home />
        <div className="mt-10 text-center">
          <Enquire />
        </div>
      </section>
      <WhyChoose />
      <Workflow />
      <Clients />
      <FAQSection label="Getting started" questions={homeFAQs} />
      <CTASection />
    </>
  );
}
