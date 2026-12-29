import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface VonderTestimonialsProps { title?: string; eyebrow?: string; }

const PEOPLE = [
  { model: "ANTWERP", quote: "It is the first piece of technology my tailor asked about — and the first one that made my phone feel optional.", name: "James", role: "VP Strategy, San Francisco", hex: "#8A939B" },
  { model: "OSLO", quote: "I dictate a thought between meetings and find it organised by evening. It remembers so I can be present.", name: "Laura", role: "Partner, IP Law, Washington DC", hex: "#B16F31" },
];

export default function VonderTestimonials({ title = "Look Ahead.", eyebrow = "08 — Worn by" }: VonderTestimonialsProps) {
  const [i, setI] = useState(0);
  const p = PEOPLE[i];
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#EFEEE9] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">{eyebrow}</p>
            <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-5 text-[clamp(42px,6vw,88px)] leading-[0.98]">{title}</h2>
          </div>
          <div className="flex rounded-full border border-[#0F0F0F]/25 p-1">
            {PEOPLE.map((x, j) => (
              <button key={x.model} onClick={() => setI(j)} className={`rounded-full px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] transition ${i === j ? "bg-[#0F0F0F] text-[#EFEEE9]" : "hover:opacity-60"}`}>
                Model {x.model}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid overflow-hidden lg:grid-cols-12">
          <div className="relative min-h-[380px] lg:col-span-5" style={{ background: `linear-gradient(160deg, ${p.hex} 0%, #1C1F21 130%)` }}>
            <svg aria-hidden viewBox="0 0 520 560" className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2">
              <path d="M260 30 C168 30 122 104 128 200 C132 268 118 330 100 396 L168 396 C158 322 166 272 182 232 L338 232 C354 272 362 322 352 396 L420 396 C402 330 388 268 392 200 C398 104 352 30 260 30Z" fill="#1C1F21" />
              <path d="M260 76 C192 76 162 134 165 212 C167 278 188 348 224 388 C244 410 276 410 296 388 C332 348 353 278 355 212 C358 134 328 76 260 76Z" fill="#B98F6E" />
              <path d="M165 196 C162 112 204 62 260 62 C316 62 358 112 355 196 C336 128 304 98 260 98 C216 98 184 128 165 196Z" fill="#1C1F21" />
              <rect x="176" y="204" width="72" height="56" rx="16" fill="#0F0F0F" />
              <rect x="272" y="204" width="72" height="56" rx="16" fill="#0F0F0F" />
              <path d="M248 222 C254 216 266 216 272 222" stroke="#0F0F0F" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M70 560 C84 492 150 462 206 444 L314 444 C370 462 436 492 450 560Z" fill="#161616" />
            </svg>
            <span className="absolute left-5 top-5 text-[11px] uppercase tracking-[0.18em] text-[#EFEEE9]/85">Model {p.model}</span>
          </div>
          <figure className="flex flex-col bg-[#161616] p-8 text-[#EFEEE9] md:p-14 lg:col-span-7">
            <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[72px] leading-[0.6] text-[#0034DE]">“</span>
            <blockquote style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-8 max-w-[720px] text-[clamp(28px,3.6vw,48px)] leading-[1.18]">{p.quote}</blockquote>
            <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-14">
              <div>
                <p className="text-[18px] font-medium">{p.name}</p>
                <p className="mt-1 text-[14px] text-[#EFEEE9]/55">{p.role}</p>
              </div>
              <div className="flex gap-3">
                <button aria-label="Previous" onClick={() => setI((i + PEOPLE.length - 1) % PEOPLE.length)} className="grid h-12 w-12 place-items-center rounded-full border border-[#EFEEE9]/35 transition hover:bg-[#EFEEE9] hover:text-[#0F0F0F]"><ArrowLeft size={18} /></button>
                <button aria-label="Next" onClick={() => setI((i + 1) % PEOPLE.length)} className="grid h-12 w-12 place-items-center rounded-full border border-[#EFEEE9]/35 transition hover:bg-[#EFEEE9] hover:text-[#0F0F0F]"><ArrowRight size={18} /></button>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
