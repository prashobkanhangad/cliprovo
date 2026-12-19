import { Intro, meta } from "@/components/Page";
import { FAQSection } from "@/components/FAQSection";
import { aboutFAQs } from "@/data/faqs";
import { Clients, CountrySection, CTASection } from "@/components/Sections";

const copy =
  "cliprovo is a remote video editing agency. We turn raw recordings into stories for creators, podcasters, marketing teams and businesses around the world.";
export const metadata = meta(
  "/about/",
  "About Our Video Editing Agency",
  copy,
  "editing",
);
export default function Page() {
  return (
    <>
      <Intro
        title="About cliprovo"
        copy={copy}
        image="editing"
        trail={[["About", "/about/"]]}
      />
      <section className="wrap split block-space">
        <div>
          <h2>Story first.</h2>
          <p className="mt-5">
            Before we open the timeline, we ask what your audience should
            remember. We build a rough cut around that idea and invite you to
            review the structure before we add transitions, titles or music.
          </p>
        </div>
        <div>
          <h2>Detail by detail.</h2>
          <p className="mt-5">
            We listen for distracting changes in volume, match colors between
            shots and check captions against the dialogue. We review the export
            at its intended size, whether that’s a phone screen or a conference
            display.
          </p>
        </div>
      </section>
      <Clients />
      <CountrySection />
      <FAQSection label="Working with cliprovo" questions={aboutFAQs} />
      <CTASection />
    </>
  );
}
