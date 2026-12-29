import { useState } from "react";
import { ArrowRight, Star } from "lucide-react";

export interface FitoTestimonialsProps {
  eyebrow?: string;
  rating?: string;
  reviewsLabel?: string;
}

const QUOTES = [
  { quote: "Twenty minutes after work and the day simply melts away. It is the calmest corner of our apartment now.", meta: "Verified customer · Riga" },
  { quote: "I sleep noticeably better since the evening steam ritual became part of my routine.", meta: "Verified customer · Berlin" },
  { quote: "It fits in our small bathroom and warms up faster than the kettle for tea. Genuinely plug and play.", meta: "Verified customer · Amsterdam" },
  { quote: "The head-out design makes all the difference — warm body, fresh air, no dizziness at all.", meta: "Verified customer · Vienna" },
  { quote: "Beautiful wood, quiet presence. Guests always ask what it is, then ask where to get one.", meta: "Verified customer · Copenhagen" },
  { quote: "After training it is my recovery ritual. Muscles feel looser and the mind finally switches off.", meta: "Verified customer · Warsaw" },
];

export default function FitoTestimonials({ eyebrow = "People who chose the Fitosauna", rating = "5.0", reviewsLabel = "Read reviews on Google" }: FitoTestimonialsProps) {
  const [index, setIndex] = useState(0);
  const active = QUOTES[index];

  return (
    <section className="w-full bg-[#FCF6EC] text-[#27221A]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <div className="flex flex-wrap items-center justify-between gap-[20px] border-b border-[#27221A]/15 pb-[24px]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
          <a href="#" className="flex items-center gap-[12px] text-[13px] font-medium">
            <span className="flex gap-[2px] text-[#B98A63]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={1.5} />
              ))}
            </span>
            <span>{rating}</span>
            <span className="text-[#736A61] underline underline-offset-[4px]">{reviewsLabel}</span>
          </a>
        </div>

        <div className="grid gap-[48px] pt-[64px] lg:grid-cols-[1fr_300px]">
          <figure>
            <span aria-hidden className="block text-[72px] font-light leading-[0.6] text-[#D7AF96]">“</span>
            <blockquote key={index} className="mt-[28px] max-w-[900px] text-[clamp(28px,4vw,52px)] font-light leading-[1.22] tracking-[-0.015em]">
              {active.quote}
            </blockquote>
            <figcaption className="mt-[32px] flex items-center gap-[16px]">
              <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#27221A] text-[13px] font-medium tracking-[0.08em] text-[#FCF6EC]">VC</span>
              <span>
                <span className="block text-[15px] font-medium">Verified customer</span>
                <span className="mt-[2px] block text-[13px] text-[#736A61]">{active.meta}</span>
              </span>
              <span className="ml-[8px] flex gap-[2px] text-[#B98A63]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={1.5} />
                ))}
              </span>
            </figcaption>
          </figure>

          <div className="flex flex-row items-end justify-between gap-[32px] lg:flex-col lg:items-end">
            <p className="text-[15px] tracking-[0.14em] text-[#736A61]">
              <span className="text-[40px] font-light text-[#27221A]">{String(index + 1).padStart(2, "0")}</span> / {String(QUOTES.length).padStart(2, "0")}
            </p>
            <div className="flex flex-col items-end gap-[24px]">
              <div className="flex gap-[8px]">
                {QUOTES.map((_, i) => (
                  <button key={i} type="button" aria-label={`Show review ${i + 1}`} onClick={() => setIndex(i)} className={`h-[3px] transition-all duration-300 ${i === index ? "w-[36px] bg-[#B98A63]" : "w-[16px] bg-[#27221A]/20 hover:bg-[#27221A]/40"}`} />
                ))}
              </div>
              <button type="button" onClick={() => setIndex((i) => (i + 1) % QUOTES.length)} className="group flex items-center gap-[14px] rounded-full border border-[#27221A]/40 px-[24px] py-[14px] text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-[#27221A] hover:text-[#FCF6EC]">
                Next
                <ArrowRight size={16} strokeWidth={1.5} className="transition group-hover:translate-x-[3px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
