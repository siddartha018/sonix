"use client";

import Link from "next/link";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "How accurate are Sonix transcriptions?",
    answer:
      "Sonix uses advanced AI algorithms to deliver industry-leading accuracy. For best results, ensure your audio is clear and free of background noise.",
  },
  {
    question: "How fast is the transcription process with Sonix?",
    answer:
      "Most projects complete in minutes. Longer recordings process quickly thanks to our distributed AI infrastructure.",
  },
  {
    question: "Which file formats does Sonix support?",
    answer:
      "Upload popular audio and video formats including MP3, WAV, MP4, MOV, and more.",
  },
  {
    question: "Can Sonix transcribe in multiple languages?",
    answer:
      "Yes. Sonix supports dozens of global languages and dialects for both transcription and translation.",
  },
  {
    question: "Is my data secure with Sonix?",
    answer:
      "We encrypt every file in transit and at rest. You control access with fine-grained team permissions and automatic expiration.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 md:py-24">
      <div className="grid gap-y-12 md:grid-cols-2 md:gap-x-10">
        {/* Left Half: FAQ Headline and Contact */}
        <div className="flex flex-col justify-center min-h-[300px] pr-2 md:pr-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-3 leading-tight">
            Frequently Asked<br className="sm:hidden" /> Questions
          </h2>
          <p className="text-base text-slate-600 mb-5 sm:text-lg max-w-xs sm:max-w-sm">
            Everything you need to know about Sonix. If you need help, visit our Support page or contact us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg w-fit"
          >
            <PhoneIcon className="h-4 w-4" />
            Contact Us
          </Link>
        </div>

        {/* Right Half: FAQ List */}
        <div className="flex flex-col gap-4 w-full">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`bg-white overflow-hidden rounded-xl shadow transition-all border border-slate-100 ${
                  isOpen ? "shadow-lg ring-[1.5px] ring-emerald-100" : "hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((curr) => (curr === index ? -1 : index))
                  }
                >
                  <span className="text-base md:text-lg font-medium text-slate-900">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "-rotate-180" : ""
                    }`}
                  >
                    <ChevronIcon className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-5 pt-2 text-slate-600 text-sm md:text-base">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 7.5 10 12.5 15 7.5" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.62 3.05a2.4 2.4 0 0 1 3.39.23l1.26 1.51a2.4 2.4 0 0 1 .44 2.27l-.54 1.73a.6.6 0 0 0 .17.61l4.06 4.06a.6.6 0 0 0 .61.17l1.73-.54a2.4 2.4 0 0 1 2.27.44l1.51 1.26a2.4 2.4 0 0 1 .23 3.39l-.76.95a2.4 2.4 0 0 1-2.37.82c-3.08-.7-6.21-2.78-9.39-5.96C6.56 11.83 4.48 8.7 3.78 5.62a2.4 2.4 0 0 1 .82-2.37l.95-.76Z" />
    </svg>
  );
}

