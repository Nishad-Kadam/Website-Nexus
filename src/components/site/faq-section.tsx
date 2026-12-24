"use client";

import { useReveal } from "@/components/site/use-reveal";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "What is NEXUS?",
    answer:
      "NEXUS is a student tech collective at VIT Chennai that brings together students interested in technology, innovation, and building projects.",
  },
  {
    question: "Who can join NEXUS?",
    answer:
      "Students interested in technology, collaboration, and learning can apply during the official recruitment cycles.",
  },
  {
    question: "Do I need prior technical experience?",
    answer:
      "Not necessarily. A willingness to learn, explore new technologies, and collaborate with others is a great starting point.",
  },
  {
    question: "How can I apply to join NEXUS?",
    answer:
      "Applications open during specific recruitment cycles throughout the year. Follow our official social media channels for updates.",
  },
  {
    question: "What does NEXUS offer?",
    answer:
      "NEXUS provides opportunities to work on projects, participate in events, collaborate with other students, and develop technical skills.",
  },
];

export function FaqSection() {
  const { ref, seen } = useReveal<HTMLDivElement>();

  return (
    <section
      id="faq"
      className="relative bg-[#070b14] scroll-mt-24"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:py-28">
        <div
          ref={ref}
          className={`reveal ${seen ? "is-visible" : ""}`}
        >
          <p className="font-mono text-[11px] tracking-[0.3em] text-primary">
            FAQs / HELP_CENTER
          </p>

          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Frequently Asked{" "}
            <span className="text-glow text-primary">
              Questions
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Curious about NEXUS? Find answers to common questions about our community, recruitment, and activities.
          </p>

          <div className="mt-10 rounded-md border border-border bg-card/60 p-5 sm:p-8">
            <Accordion type="single" collapsible>
              {FAQS.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="border-border"
                >
                  <AccordionTrigger className="font-mono text-sm text-foreground hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>

                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}