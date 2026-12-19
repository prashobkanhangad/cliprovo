import { Suspense } from "react";
import { Mail } from "lucide-react";
import { Breadcrumbs, meta } from "@/components/Page";
import { email, WhatsAppContactButton, SocialLinks } from "@/components/Footer";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FAQSection } from "@/components/FAQSection";
import { contactFAQs } from "@/data/faqs";
import { countries } from "@/lib/countries";

export const metadata = meta(
  "/contact/",
  "Contact cliprovo · Discuss Your Video Project",
  "Send your video editing brief to cliprovo or contact us directly to arrange a free consultation about your goals, timeline and deliverables.",
  "editing",
);
export default function Contact() {
  return (
    <>
      <Breadcrumbs trail={[["Contact", "/contact/"]]} />
      <div className="wrap contact grid items-start gap-10 lg:grid-cols-[.76fr_1.24fr]">
        <section className="space-y-6">
          <div className="eyebrow">Free consultation</div>
          <h1>Discuss Your Project</h1>
          <p>
            Tell us what you’re making. We’ll review your brief, follow up by
            email and agree on the creative direction, schedule and final files
            with you.
          </p>
          <p>
            No need to send raw footage yet. A public reference link is enough
            to get started.
          </p>
          <div className="grid justify-items-start gap-5">
            <a className="text-link accent" href={`mailto:${email}`}>
              <Mail />
              {email}
            </a>
            <WhatsAppContactButton />
            <SocialLinks />
          </div>
        </section>
        <Suspense
          fallback={
            <div
              className="h-96 panel animate-pulse"
              role="status"
              aria-label="Loading enquiry form"
            />
          }
        >
          <EnquiryForm countries={countries} email={email} />
        </Suspense>
      </div>
      <FAQSection label="Your enquiry" questions={contactFAQs} email={email} />
    </>
  );
}
