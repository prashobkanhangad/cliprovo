import Link from "next/link";
import { ArrowUpRight, AudioLines, Minus, Plus } from "lucide-react";
import { contactPath } from "@/data/catalog";
import type { Questions } from "@/data/faqs";
import { Schema } from "./Page";

function FAQAccordion({ questions }: { questions: Questions }) {
  return (
    <div className="faq-list grid gap-3">
      {questions.map(([question, answer], index) => (
        <details key={question} className="panel" open={index === 0}>
          <summary>
            {question}
            <span aria-hidden="true">
              <Plus size={18} />
              <Minus size={18} />
            </span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection({
  label,
  questions,
  service,
  email,
}: {
  label: string;
  questions: Questions;
  service?: string;
  email?: string;
}) {
  return (
    <section
      id="faq"
      className="faq wrap block-space"
      aria-labelledby="faq-title"
    >
      <div>
        <div className="eyebrow">
          <AudioLines aria-hidden="true" />
          {label}
        </div>
        <h2 id="faq-title">
          Frequently asked <span className="accent">questions</span>
        </h2>
      </div>
      <FAQAccordion questions={questions} />
      <div className="faq-contact">
        <p>Still have a question?</p>
        <Link
          className="text-link accent"
          href={email ? `mailto:${email}` : contactPath(service)}
        >
          {email ? "Email cliprovo" : "Ask about your project"}{" "}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <Schema
        value={{
          "@type": "FAQPage",
          mainEntity: questions.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }}
      />
    </section>
  );
}
