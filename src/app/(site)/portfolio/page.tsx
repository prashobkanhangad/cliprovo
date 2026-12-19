import { Intro, meta, VideoSchema } from "@/components/Page";
import { Portfolio } from "@/components/Showcase";
import { FAQSection } from "@/components/FAQSection";
import { portfolioFAQs } from "@/data/faqs";
import { CTASection } from "@/components/Sections";

const title = "Video Editing Portfolio";
const copy =
  "Explore editing styles across YouTube, short-form, podcast and commercial video. Projects marked Sample are concept studies, not client commissions.";
export const metadata = meta("/portfolio/", title, copy, "car");
export default function Page() {
  return (
    <>
      <Intro title={title} copy={copy} trail={[["Portfolio", "/portfolio/"]]} />
      <VideoSchema />
      <section aria-label="Video samples" className="wrap pb-20">
        <Portfolio />
      </section>
      <FAQSection label="Our work" questions={portfolioFAQs} />
      <CTASection />
    </>
  );
}
