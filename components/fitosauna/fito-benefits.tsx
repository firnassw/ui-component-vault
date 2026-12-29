import { useState } from "react";
import { ArrowLeft, ArrowRight, Brain, HeartPulse, Leaf, Moon, Sparkles, Wind } from "lucide-react";

export interface FitoBenefitsProps {
  eyebrow?: string;
  headline?: string;
  initialIndex?: number;
}

const BENEFITS = [
  { title: "Relaxation", icon: Leaf, text: "Warm steam loosens tight shoulders and slows the pace of the day. Twenty quiet minutes are enough to feel the tension leave." },
  { title: "Sleep", icon: Moon, text: "A gentle rise and fall in body temperature helps you drift off faster and sleep more deeply through the night." },
  { title: "Recovery", icon: HeartPulse, text: "Heat and humidity support circulation and ease sore muscles after training, work or a long day on your feet." },
  { title: "Mind clarity", icon: Brain, text: "Stepping away from screens into warm, quiet steam clears mental noise and makes room for calmer thinking." },
  { title: "Easy routine", icon: Sparkles, text: "Plug in, add water, wait under fifteen minutes. A ritual small enough to keep, even on busy weekdays." },
  { title: "Aromatherapy", icon: Wind, text: "Essential oils carried by the steam turn each session into a scent ritual — pine, eucalyptus or citrus." },
  { title: "Trusted therapy", icon: HeartPulse, text: "A gentle 45°C with near-full humidity: a therapy format used for generations, made safe for home use." },
];

export default function FitoBenefits({ eyebrow = "Benefits", headline = "Seven reasons to make steam a habit", initialIndex = 0 }: FitoBenefitsProps) {
  const [index, setIndex] = useState(Math.min(Math.max(initialIndex, 0), BENEFITS.length - 1));
  const active = BENEFITS[index];
  const Icon = active.icon;
  const step = (dir: number) => setIndex((i) => (i + dir + BENEFITS.length) % BENEFITS.length);

  return (
    <section className="w-full bg-[#27221A] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <div className="flex flex-wrap items-end justify-between gap-[24px]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D7AF96]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
            <h2 className="mt-[20px] max-w-[720px] text-[clamp(34px,4.6vw,64px)] font-light leading-[1.05] tracking-[-0.02em]">{headline}</h2>
          </div>
          <div className="flex items-center gap-[20px]">
            <p className="text-[15px] tracking-[0.14em] text-[#FCF6EC]/70">
              <span className="text-[28px] text-[#FCF6EC]">{String(index + 1).padStart(2, "0")}</span> / {String(BENEFITS.length).padStart(2, "0")}
            </p>
            <div className="flex gap-[10px]">
              <button type="button" aria-label="Previous benefit" onClick={() => step(-1)} className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#FCF6EC]/30 transition hover:bg-[#FCF6EC] hover:text-[#27221A]"><ArrowLeft size={18} strokeWidth={1.5} /></button>
              <button type="button" aria-label="Next benefit" onClick={() => step(1)} className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#FCF6EC]/30 transition hover:bg-[#FCF6EC] hover:text-[#27221A]"><ArrowRight size={18} strokeWidth={1.5} /></button>
            </div>
          </div>
        </div>

        <div className="mt-[56px] grid gap-[48px] lg:grid-cols-[1fr_480px]">
          <ul>
            {BENEFITS.map((b, i) => (
              <li key={b.title} className="border-t border-[#FCF6EC]/15 last:border-b">
                <button type="button" onClick={() => setIndex(i)} aria-pressed={i === index} className={`group flex w-full items-baseline gap-[20px] py-[18px] text-left transition md:py-[20px] ${i === index ? "text-[#D7AF96]" : "text-[#FCF6EC]/55 hover:text-[#FCF6EC]"}`}>
                  <span className="text-[12px] tracking-[0.14em] text-[#736A61]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`font-light tracking-[-0.01em] transition-all ${i === index ? "text-[34px] md:text-[48px]" : "text-[24px] md:text-[32px]"}`}>{b.title}</span>
                  <ArrowRight size={20} strokeWidth={1.5} className={`ml-auto shrink-0 transition ${i === index ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`} />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-between bg-[#161310] p-[32px] md:p-[44px]">
            <div>
              <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#D7AF96]/50 text-[#D7AF96]">
                <Icon size={27} strokeWidth={1.25} />
              </span>
              <h3 className="mt-[32px] text-[32px] font-light leading-[1.15]">{active.title}</h3>
              <p className="mt-[16px] text-[15px] leading-[1.7] text-[#FCF6EC]/70">{active.text}</p>
            </div>
            <div className="mt-[44px]">
              <div className="h-[2px] w-full bg-[#FCF6EC]/15">
                <div className="h-full bg-[#B98A63] transition-all duration-500" style={{ width: `${((index + 1) / BENEFITS.length) * 100}%` }} />
              </div>
              <p className="mt-[14px] text-[11px] uppercase tracking-[0.2em] text-[#736A61]">Steam therapy · At home</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
