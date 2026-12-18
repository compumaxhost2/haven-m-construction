"use client";
import { useState } from 'react';

const faqs = [
  {
    question: 'What construction services does Haven M Construction provide?',
    answer:
      'Haven M Construction provides veterinary hospital construction, commercial construction, design-build services, residential construction and custom home additions.',
  },
  {
    question: 'Where is Haven M Construction located?',
    answer:
      'Haven M Construction is based in Verona, New Jersey, and serves clients throughout Northern New Jersey.',
  },
  {
    question: 'Does Haven M Construction build veterinary hospitals?',
    answer:
      "Yes. Veterinary hospital construction and specialized animal healthcare facilities are among the company's construction services.",
  },
  {
    question: 'Does Haven M Construction provide home additions?',
    answer:
      'Yes. The company provides residential construction and home addition services for homeowners.',
  },
  {
    question: 'Does Haven M Construction provide commercial construction?',
    answer:
      'Yes. Commercial construction services include office construction, renovations and commercial build-outs.',
  },
  {
    question: 'How can I discuss a construction project with Haven M Construction?',
    answer:
      'You can contact Haven M Construction through the website inquiry form or by phone to discuss your project requirements.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-linen border-t border-forest/10 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-forest-deep">
              <span className="inline-block h-px w-10 bg-forest-deep/60" />
              Common Questions
            </div>

            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.04] tracking-[-0.02em] text-forest">
              Frequently Asked{' '}
              <span className="italic text-terracotta">Questions</span>
            </h2>

            <p className="mt-5 text-[16px] leading-relaxed text-forest-deep">
              Answers to common questions about our veterinary, residential, commercial, and design-build construction services across Northern New Jersey.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-forest/10 bg-card transition-colors hover:border-clay/60"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-lg sm:text-xl leading-snug text-forest">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/15 text-base font-medium text-forest transition-colors"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-[15px] leading-relaxed text-forest-deep border-t border-forest/10 mt-1 pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
