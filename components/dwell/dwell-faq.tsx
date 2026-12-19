// FAQ — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Daftar pertanyaan serif besar; satu terbuka menampilkan jawaban placeholder di panel olive.

import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";

export type DwellFaqProps = { heading?: string; questions?: string[]; answer?: string; moreLabel?: string };

const SERIF = "Georgia, 'Times New Roman', serif";

const DEFAULT_QUESTIONS = [
  "Is this just rent-to-buy?",
  "What makes Dwell different?",
  "What's the catch?",
  "How do I build wealth?",
  "Who is Dwell really for?",
  "How much do I need to get started?",
  "Can I stay forever?",
  "Can I make the home my own?",
];

export default function DwellFaq({
  heading = "your questions answered",
  questions = DEFAULT_QUESTIONS,
  answer = "Short placeholder answer. The full explanation lives on the FAQs page, with a short video for every question.",
  moreLabel = "More FAQs",
}: DwellFaqProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-[#F5F4ED] px-5 py-24 text-[#373710] md:px-12 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <h2 style={{ fontFamily: SERIF }} className="max-w-[700px] text-5xl lowercase leading-[1.02] tracking-tight md:text-7xl">
          {heading}
        </h2>
        <ul className="mt-16">
          {questions.map((question, i) => {
            const isOpen = i === open;
            return (
              <li key={question} className="border-t border-[#373710]/15 last:border-b">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span style={{ fontFamily: SERIF }} className={`text-3xl tracking-tight transition md:text-[40px] ${isOpen ? "text-[#5D5D49]" : ""}`}>
                    {question}
                  </span>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#373710]/30 transition ${isOpen ? "rotate-45 bg-[#373710] text-[#F5F4ED]" : ""}`}>
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                {isOpen && (
                  <div className="mb-6 max-w-[760px] rounded-[20px] bg-[#373710] p-7 text-[#F5F4ED] md:p-9">
                    <p className="text-[17px] leading-relaxed text-[#DAD9D2]">{answer}</p>
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#AAD1EE]">Video answer · 00:00</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <a
          href="#"
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-[#373710] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:bg-[#373710] hover:text-[#F5F4ED]"
        >
          {moreLabel}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
