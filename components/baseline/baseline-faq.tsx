// FAQ — rebuild bersih (clean room) dari section FAQ Baseline Studio; pertanyaan placeholder generik.
// Tab kategori mono + accordion hairline, state tab aktif dan item terbuka.

import { useState } from "react";
import { Plus } from "lucide-react";

export type BaselineFaqItem = { question: string; answer: string };
export type BaselineFaqCategory = { name: string; items: BaselineFaqItem[] };

export type BaselineFaqProps = {
  label?: string;
  heading?: string;
  categories?: BaselineFaqCategory[];
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineFaq({
  label = "(Questions)",
  heading = "Frequently asked questions",
  categories = [
    {
      name: "General",
      items: [
        { question: "Who do you usually work with?", answer: "Growing companies — typically 10 to 200 people — whose product has outgrown the brand and website they started with." },
        { question: "Do you work remotely?", answer: "Yes. We run weekly video reviews and shared workspaces, so location rarely matters. Most clients never meet us in person." },
        { question: "What do you need from us to start?", answer: "One decision-maker, access to your current materials, and thirty minutes for the intro call. We handle the rest." },
      ],
    },
    {
      name: "Scope",
      items: [
        { question: "Can we hire you for just a website?", answer: "Yes, though we will first check whether the underlying positioning is clear enough for a website to work." },
        { question: "Do you write the copy too?", answer: "We write headlines and key pages with you. Long-form content can be added or handed to your team with our templates." },
        { question: "What about motion and animation?", answer: "Lightweight 2D animation for web and social is part of most identity packages." },
      ],
    },
    {
      name: "Pricing",
      items: [
        { question: "How much does a typical project cost?", answer: "Most brand-plus-website projects land in a fixed range we confirm after the free intro call — no hourly billing, no surprises." },
        { question: "Do you offer payment in instalments?", answer: "Yes, projects are usually split across kickoff, design approval and launch." },
      ],
    },
    {
      name: "Progress",
      items: [
        { question: "How do we follow the work?", answer: "Weekly demos of real pages and a shared board. You always see the current state, never a big reveal at the end." },
        { question: "How many revision rounds are included?", answer: "Two structured rounds per phase, which in practice is enough when feedback comes from one decision-maker." },
      ],
    },
    {
      name: "Timelines",
      items: [
        { question: "How fast can we launch?", answer: "A typical brand and website ships in three to four weeks from kickoff, assuming feedback within two working days." },
        { question: "Can you work to a fixed launch date?", answer: "Usually yes — tell us the date on the intro call and we will say honestly whether it is realistic." },
      ],
    },
    {
      name: "Legal",
      items: [
        { question: "Who owns the final files?", answer: "You do, in full, once the project is paid — including source files, fonts licences guidance and guidelines." },
        { question: "Do you sign NDAs?", answer: "Happily, before the intro call if you prefer." },
      ],
    },
  ],
}: BaselineFaqProps) {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const items = categories[tab]?.items ?? [];
  return (
    <section style={{ fontFamily: FONT }} className="bg-white text-[#040404]">
      <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D9]">
        <div className="grid lg:grid-cols-[38%_62%]">
          <div className="px-5 py-14 md:px-8 md:py-20 lg:border-r lg:border-[#D9D9D9]">
            <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">{label}</p>
            <h2 className="mt-4 max-w-[420px] text-[36px] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[48px]">
              {heading}
            </h2>
            <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-[#6B6B6B]">
              Something missing? Ask us on the intro call — <span style={{ fontFamily: SERIF }} className="italic text-[#040404]">the first one is free.</span>
            </p>
            <span style={{ fontFamily: MONO }} className="mt-8 block text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
              07 / FAQ
            </span>
          </div>

          <div>
            {/* tab kategori */}
            <div className="flex flex-wrap border-b border-[#D9D9D9]" style={{ fontFamily: MONO }}>
              {categories.map((category, i) => (
                <button
                  key={category.name}
                  onClick={() => { setTab(i); setOpen(0); }}
                  className={`px-4 py-3.5 text-[10px] uppercase tracking-[0.16em] transition md:px-5 ${
                    tab === i ? "bg-[#040404] text-white" : "text-[#6B6B6B] hover:bg-[#F6F6F6] hover:text-[#040404]"
                  } ${i > 0 ? "border-l border-[#D9D9D9]" : ""}`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* accordion */}
            <div>
              {items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.question} className="border-b border-[#D9D9D9] last:border-b-0">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-8"
                    >
                      <span style={{ fontFamily: MONO }} className="shrink-0 text-[10px] text-[#6B6B6B]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`flex-1 text-[16px] font-medium tracking-tight transition-colors md:text-[18px] ${isOpen ? "text-[#040404]" : "text-[#6B6B6B]"}`}>
                        {item.question}
                      </span>
                      <Plus className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                    </button>
                    {isOpen && (
                      <p className="max-w-[640px] px-5 pb-6 pl-[52px] text-[14px] leading-relaxed text-[#6B6B6B] md:px-8 md:pl-[68px]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
