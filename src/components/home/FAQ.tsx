"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you provide online LLB and LLM coaching classes?",
    answer:
      "Yes. We provide both Online Live Classes and Offline Classroom Programs with recorded lectures, study materials, mock tests, and doubt-clearing sessions for LLB, LLM, Judiciary, and UGC NET (Law).",
  },
  {
    question: "What is the duration of the Judiciary coaching course?",
    answer:
      "The Judiciary preparation program generally takes 6 to 12 months depending on your preparation level and batch selection. We offer comprehensive coverage of BNS, BNSS, and BSA syllabus.",
  },
  {
    question: "Do you provide study materials for law entrance exams?",
    answer:
      "Yes. Every student receives premium printed notes, practice questions, current affairs, previous year papers, and regular test series for LLB, LLM, and Judiciary exams.",
  },
  {
    question: "Is there any free demo class available for law coaching?",
    answer:
      "Yes. You can attend a free demo class before taking admission to understand our teaching methodology, faculty expertise, and course structure for law entrance preparation.",
  },
  {
    question: "Which law courses are available at Riya Law Academy?",
    answer:
      "We offer Judiciary, CLAT PG, LLB Entrance, LLM Entrance, CUET Law, AIBE, UGC NET (Law), and various other law entrance preparation programs.",
  },
  {
    question: "What is the fee structure for online law coaching?",
    answer:
      "Our fee structure varies based on the course and duration. We offer flexible payment options and scholarships for deserving students. Contact us for detailed fee information.",
  },
  {
    question: "How can I enroll for LLB online coaching?",
    answer:
      "You can enroll through our website by filling the admission form or by contacting our admission team. We offer both online and offline enrollment options.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white py-10">
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />

      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-violet-200 blur-[120px] opacity-40"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-200 blur-[120px] opacity-40"></div>

      <div className="relative mx-auto max-w-4xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Frequently Asked Questions About{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Online Law Coaching
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Find answers to the most common questions about our <strong>LLB online coaching</strong>,{" "}
            <strong>LLM entrance preparation</strong>, <strong>Judiciary coaching</strong>, 
            admission process, study materials, and online classes for law entrance exams in India.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between px-8 py-6 text-left"
                aria-expanded={open === index}
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>

                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 transition-transform duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown size={22} />
                </div>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  open === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-violet-100 px-8 py-6 leading-8 text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA - For users who still have questions */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Still have questions?{" "}
            <Link href="/contact" className="text-violet-600 font-semibold hover:underline">
              Contact our support team
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}