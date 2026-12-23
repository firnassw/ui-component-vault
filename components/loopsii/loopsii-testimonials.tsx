// Loopsii Testimonials — clean-room rebuild of "Heard from the early ones" carousel.

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

export type LoopsiiTestimonialsProps = {
  heading?: string;
  quotes?: { headline: string; body: string; name: string; role: string; bg: string }[];
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

export default function LoopsiiTestimonials({
  heading = "Heard from the early ones.",
  quotes = [
    {
      headline: "Organised and on track.",
      body: "As a creative working on multiple projects at once, Loopsii has been super helpful for keeping everything organised and on track. It's intuitive, easy to use, and makes managing the day-to-day so much easier. Love having everything in one place.",
      name: "Isabel M.",
      role: "Design director",
      bg: "#E2F298",
    },
    {
      headline: "For the money I'm paying… it's a steal.",
      body: "I send clients a Loopsii recording instead of another call, and they leave comments right on it. I tell my AI agent to tell Loopsii what to do — my favourite kind of admin. All for less than one coffee.",
      name: "Marina M.",
      role: "Creative director",
      bg: "#F6D0C7",
    },
    {
      headline: "This one stays.",
      body: "I didn't expect to get attached to a project tool. My hours turn into invoices, my tasks sit next to the code I write, and admin now takes about 10 minutes a week. More time for actual work.",
      name: "Andres V.",
      role: "AI developer",
      bg: "#D0E5F2",
    },
    {
      headline: "No more 2-hour calls.",
      body: "Kudos to Loopsii for how easy it is to make an invoice. I send mine at the end of the month and it takes a couple of minutes. And screen recordings help so much with communication, so nobody has to sit through 2-hour calls.",
      name: "Nika K.",
      role: "Product designer",
      bg: "#E8E8E3",
    },
    {
      headline: "One tab instead of twenty.",
      body: "I work with several teams at once, each with its own workspace, task board and tools, so I used to juggle a million tabs. With Loopsii it's all in one place. My favourite part is the meeting assistant — I can listen back to the exact moment a task came up.",
      name: "Anna S.",
      role: "Product manager",
      bg: "#C4F041",
    },
  ],
}: LoopsiiTestimonialsProps) {
  const [index, setIndex] = useState(0);
  const quote = quotes[index];
  const move = (dir: number) => setIndex((i) => (i + dir + quotes.length) % quotes.length);
  const initials = quote.name.split(" ").map((p) => p[0]).join("").replace(".", "");

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#1C1C1A] px-6 py-14 text-[#F6F6F4] sm:px-10 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p style={{ fontFamily: HAND }} className="-rotate-2 text-[26px] leading-none text-[#C4F041]">early freelancers, real words</p>
          <h2 className="mt-3 text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
        </div>
        <div className="flex items-center gap-3">
          <p style={{ fontFamily: MONO }} className="text-[15px] font-medium tabular-nums">
            {String(index + 1).padStart(2, "0")}<span className="text-[#73736E]"> / {String(quotes.length).padStart(2, "0")}</span>
          </p>
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F6F4]/25 transition hover:bg-[#F6F6F4]/10">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C4F041] text-[#1C1C1A] transition hover:bg-[#E2F298]">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <figure key={quote.name} className="mt-12 grid gap-8 rounded-[24px] bg-[#F6F6F4] p-7 text-[#1C1C1A] sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-12">
        <div className="flex lg:flex-col lg:items-start lg:justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-[16px]" style={{ background: quote.bg }}>
            <Quote className="h-7 w-7" strokeWidth={2.2} />
          </span>
          <div className="ml-4 flex gap-0.5 lg:ml-0 lg:mt-10" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4.5 w-4.5 fill-[#0F6E57] text-[#0F6E57]" />
            ))}
          </div>
        </div>

        <div>
          <blockquote>
            <p className="text-[clamp(26px,4vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em]">{quote.headline}</p>
            <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-[#73736E]">{quote.body}</p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-full text-[14px] font-bold" style={{ background: quote.bg }}>
              {initials}
            </span>
            <span>
              <span className="block text-[16px] font-semibold">{quote.name}</span>
              <span className="block text-[14px] text-[#73736E]">{quote.role}</span>
            </span>
          </figcaption>
        </div>
      </figure>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <ol className="flex gap-2">
          {quotes.map((q, i) => (
            <li key={q.name}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Testimonial ${i + 1} of ${quotes.length}: ${q.name}`}
                aria-current={index === i}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-[12px] font-bold transition ${index === i ? "bg-[#C4F041] text-[#1C1C1A]" : "border border-[#F6F6F4]/25 text-[#9E9E96] hover:text-[#F6F6F4]"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            </li>
          ))}
        </ol>
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#73736E]">
          {index + 1} of {quotes.length} · shipped weekly, shaped by them
        </p>
      </div>
    </section>
  );
}
