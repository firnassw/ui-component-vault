// Process — rebuild bersih (clean room) dari section proses Baseline Studio; teks placeholder.
// "Three steps. The first one is free." — tiga langkah bernomor serif + sub-blok The words/The look/The rules.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type BaselineStep = {
  number: string;
  title: string;
  duration: string;
  badge?: string;
  description: string;
  deliverables: string[];
};

export type BaselineProcessProps = {
  label?: string;
  heading?: string;
  headingAccent?: string;
  steps?: BaselineStep[];
  blocks?: { title: string; description: string }[];
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineProcess({
  label = "(How it works)",
  heading = "Three steps.",
  headingAccent = "The first one is free.",
  steps = [
    {
      number: "01",
      title: "Intro call",
      duration: "30 minutes",
      badge: "Free",
      description: "We look at where your brand stands, what is holding growth back, and whether we are the right team to fix it. No pitch deck.",
      deliverables: ["Honest diagnosis", "Fixed quote", "Clear timeline"],
    },
    {
      number: "02",
      title: "Strategy & design",
      duration: "3–4 weeks",
      description: "Positioning first, then identity and website design in weekly cycles. You review real pages, not mood boards.",
      deliverables: ["Positioning", "Identity system", "Web design"],
    },
    {
      number: "03",
      title: "Build & launch",
      duration: "1–2 weeks",
      description: "We build, test and ship — then hand over guidelines and templates your team can run without us.",
      deliverables: ["Development", "Guidelines", "Launch support"],
    },
  ],
  blocks = [
    { title: "The words", description: "Positioning and messaging: what you say, to whom, and why it should matter to them." },
    { title: "The look", description: "Identity and interface: a visual system distinctive enough to recognise, simple enough to use daily." },
    { title: "The rules", description: "Guidelines and templates so every future page, deck and post stays on brand without a designer on call." },
  ],
}: BaselineProcessProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F6F6F6] text-[#040404]">
      <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D9]">
        <div className="px-5 pb-10 pt-14 md:px-8 md:pt-20">
          <div className="flex items-center justify-between" style={{ fontFamily: MONO }}>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">{label}</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">06 / Process</span>
          </div>
          <h2 className="mt-6 text-[38px] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[56px] lg:text-[68px]">
            {heading} <span className="text-[#6B6B6B]">{headingAccent}</span>
          </h2>
        </div>

        {/* tiga langkah bernomor */}
        <div className="grid border-t border-[#D9D9D9] lg:grid-cols-3">
          {steps.map((step, i) => {
            const isActive = active === i;
            return (
              <article
                key={step.number}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`cursor-pointer px-6 py-8 transition-colors duration-300 md:px-8 md:py-10 ${
                  i > 0 ? "border-t border-[#D9D9D9] lg:border-l lg:border-t-0" : ""
                } ${isActive ? "bg-[#040404] text-white" : "bg-transparent"}`}
              >
                <div className="flex items-start justify-between">
                  <span style={{ fontFamily: SERIF }} className="text-[56px] leading-none tracking-tight">
                    {step.number}
                  </span>
                  <span
                    style={{ fontFamily: MONO }}
                    className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] ${
                      isActive ? "bg-white text-[#040404]" : "bg-[#CDCDCD] text-[#040404]"
                    }`}
                  >
                    {step.duration}{step.badge ? ` — ${step.badge}` : ""}
                  </span>
                </div>
                <h3 className="mt-8 text-[24px] font-medium tracking-tight">{step.title}</h3>
                <p className={`mt-3 text-[14px] leading-relaxed ${isActive ? "text-white/65" : "text-[#6B6B6B]"}`}>
                  {step.description}
                </p>
                <ul className={`mt-7 space-y-0 border-t ${isActive ? "border-white/15" : "border-[#D9D9D9]"}`}>
                  {step.deliverables.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2.5 border-b py-2.5 text-[13px] ${isActive ? "border-white/15" : "border-[#D9D9D9]"}`}
                    >
                      <span aria-hidden className={`h-[8px] w-[16px] shrink-0 ${isActive ? "bg-white" : "bg-[#040404]"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* sub-blok: The words / The look / The rules */}
        <div className="grid border-t border-[#D9D9D9] md:grid-cols-3">
          {blocks.map((block, i) => (
            <div key={block.title} className={`px-6 py-7 md:px-8 ${i > 0 ? "border-t border-[#D9D9D9] md:border-l md:border-t-0" : ""}`}>
              <h3 className="flex items-center gap-2 text-[17px] font-medium tracking-tight">
                <span style={{ fontFamily: SERIF }} className="italic text-[#6B6B6B]">The</span>
                {block.title.replace(/^The\s+/i, "")}
              </h3>
              <p className="mt-2.5 max-w-[340px] text-[13px] leading-relaxed text-[#6B6B6B]">{block.description}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#D9D9D9] px-5 py-6 md:px-8">
          <a href="#" className="inline-flex items-center gap-1.5 bg-[#040404] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#131313]">
            Book the free intro call
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
