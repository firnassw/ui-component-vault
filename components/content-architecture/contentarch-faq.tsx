// FAQ — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: pertanyaan dan jawaban adalah placeholder generik, bukan teks situs asli.

import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

export type ContentArchFaqProps = { title?: string; ctaLabel?: string; items?: { question: string; answer: string }[] };

const DEFAULT_ITEMS = [
  "What is included in the kit?", "Which edition should I choose?", "Can I use it for client work?", "Do I need a database?",
  "How are updates delivered?", "Can I customize the editor?", "Is support included?", "What is the refund policy?",
].map((question) => ({ question, answer: "Placeholder answer explaining this point in two calm, concrete sentences for the reader." }));

export default function ContentArchFaq({ title = "Questions, answered", ctaLabel = "GET THE KIT", items = DEFAULT_ITEMS }: ContentArchFaqProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="font-tca bg-[#1B1B1B] px-6 py-20 text-[#F1EEE4] md:px-12 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="md:sticky md:top-10 md:self-start">
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
          <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#F1EEE4] px-5 py-3.5 font-mono text-[11px] uppercase tracking-widest text-[#1B1B1B] hover:bg-[#FF7A00] hover:text-[#FFFFFF]">
            {ctaLabel} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div>
          {items.map((item, i) => (
            <div key={item.question} className="border-t border-[#8A8578]/40 py-5 last:border-b">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 text-left">
                <span className="font-mono text-[12px] uppercase tracking-widest md:text-[13px]">{item.question}</span>
                {open === i ? <Minus className="h-4 w-4 shrink-0 text-[#FF7A00]" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              {open === i && <p className="mt-3 max-w-xl leading-relaxed text-[#8A8578]">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
