import { Intro, meta } from "@/components/Page";
import { FAQSection } from "@/components/FAQSection";
import { servicesFAQs } from "@/data/faqs";
import { Services, Workflow, CTASection } from "@/components/Sections";

const title = "Professional Video Editing Services";
const copy =
  "Choose an edit for your channel, campaign or event. From a single vertical clip to an ongoing series, we plan each project around your footage and audience.";
export const metadata = meta("/services/", title, copy, "editing");
export default function Page() {
  return (
    <>
      <Intro title={title} copy={copy} trail={[["Services", "/services/"]]} />
      <section className="wrap pb-16">
        <h2 className="sr-only">Editing specialties</h2>
        <Services />
      </section>
      <Workflow />
      <FAQSection label="Choosing a service" questions={servicesFAQs} />
      <CTASection />
    </>
  );
}
