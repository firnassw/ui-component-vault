// Testimonials — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: pola latar teks mikro dan avatar inisial diganti div, bukan aset situs asli.

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type ContentArchTestimonialsProps = { title?: string; items?: { quote: string; name: string; role: string }[] };

const DEFAULT_ITEMS = [
  { quote: "Placeholder quote about shipping a content site in days instead of weeks, without giving up structure.", name: "Alex Placeholder", role: "PRODUCT LEAD" },
  { quote: "Placeholder quote about editors finally enjoying the publishing flow and previews they can trust.", name: "Blair Placeholder", role: "DESIGN DIRECTOR" },
  { quote: "Placeholder quote about a codebase the whole team can read, extend, and hand over with confidence.", name: "Casey Placeholder", role: "FOUNDER" },
];

export default function ContentArchTestimonials({ title = "What teams say", items = DEFAULT_ITEMS }: ContentArchTestimonialsProps) {
  const [index, setIndex] = useState(0);
  const item = items[index];
  const next = items[(index + 1) % items.length];
  return (
    <section className="font-tca relative overflow-hidden bg-[#F1EEE4] px-6 py-20 text-[#1B1B1B] md:px-12 md:py-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden font-mono text-[10px] uppercase leading-6 tracking-[0.3em] text-[#E4DFD2]" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <p key={i} className="whitespace-nowrap">{"CONTENT STRUCTURE SYSTEM EDITORIAL ".repeat(6)}</p>
        ))}
      </div>
      <div className="relative mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <div className="relative mt-12">
          <div className="absolute inset-y-6 right-0 hidden w-24 rounded-md border border-dotted border-[#8A8578] bg-[#E4DFD2] p-4 md:block" aria-hidden="true">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#8A8578]">{next.name}</p>
          </div>
          <figure className="relative rounded-md border border-dotted border-[#8A8578] bg-[#1B1B1B] p-8 text-[#F1EEE4] md:mr-16 md:p-12">
            <blockquote className="max-w-3xl text-2xl font-medium leading-snug md:text-4xl">“{item.quote}”</blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#FF7A00] font-mono text-sm font-bold text-[#FFFFFF]">{item.name.split(" ").map((w) => w[0]).join("")}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest">{item.name}<span className="block pt-1 text-[#8A8578]">{item.role}</span></span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <button onClick={() => setIndex((index - 1 + items.length) % items.length)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-dotted border-[#8A8578] bg-[#FFFFFF] hover:bg-[#1B1B1B] hover:text-[#F1EEE4]"><ArrowLeft className="h-4 w-4" /></button>
          <button onClick={() => setIndex((index + 1) % items.length)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-dotted border-[#8A8578] bg-[#FFFFFF] hover:bg-[#1B1B1B] hover:text-[#F1EEE4]"><ArrowRight className="h-4 w-4" /></button>
          <p className="font-mono text-[11px] tracking-widest text-[#8A8578]">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
        </div>
      </div>
    </section>
  );
}
