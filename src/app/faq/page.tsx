import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | RVA Snow Removal",
  description:
    "Frequently asked questions about RVA Snow Removal services, coverage, and scheduling in the Richmond area.",
};

const faqs = [
  {
    question: "What areas do you serve?",
    answer:
      "We primarily serve the City of Richmond along with Henrico, Chesterfield, and Hanover counties. If you are slightly outside this area, reach out and we can let you know if we can add you to our route.",
  },
  {
    question: "Do you offer 24/7 emergency service?",
    answer:
      "Yes. During winter weather, we monitor conditions and respond around the clock for contract and on‑call customers.",
  },
  {
    question: "Do you offer seasonal contracts?",
    answer:
      "Yes. We provide seasonal contracts for both residential and commercial properties, which include priority response and predictable pricing.",
  },
  {
    question: "How do I request service?",
    answer:
      "You can call or text John at 804.218-3105, email albusjohn23@gmail.com, or submit the quote form on our website.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Quick answers to the most common questions about snow and ice
            services from RVA Snow Removal.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                {faq.question}
              </h2>
              <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}