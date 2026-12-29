import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface FitoRecoveryProps {
  eyebrow?: string;
  headline?: string;
  ctaLabel?: string;
}

const STATS = [
  { value: "<1 m²", label: "Footprint in your home" },
  { value: "<15 min", label: "From switch-on to steam" },
  { value: "45°C", label: "Gentle, breathable heat" },
];

export default function FitoRecovery({ eyebrow = "Why Fitosauna", headline = "Modern life leaves little room for recovery", ctaLabel = "Get a consultation" }: FitoRecoveryProps) {
  return (
    <section className="w-full bg-[#FCF6EC] text-[#27221A]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <div className="flex items-center justify-between border-b border-[#27221A]/15 pb-[20px]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]">01 — Recovery</p>
        </div>

        <h2 className="mt-[56px] max-w-[980px] text-[clamp(38px,5.6vw,80px)] font-light leading-[1.04] tracking-[-0.02em]">
          {headline}. <span className="text-[#B98A63]">Fitosauna is here to make stress relief possible.</span>
        </h2>

        <div className="mt-[64px] grid gap-[48px] lg:grid-cols-[1fr_420px]">
          <div className="grid content-start gap-[0px] sm:grid-cols-3">
            {STATS.map((s, i) => (
              <div key={s.label} className={`border-t border-[#27221A]/20 py-[28px] sm:pr-[28px] ${i > 0 ? "sm:border-l sm:pl-[28px]" : ""}`}>
                <p className="text-[44px] font-light leading-none tracking-[-0.02em] md:text-[56px]">{s.value}</p>
                <p className="mt-[14px] max-w-[180px] text-[14px] leading-[1.55] text-[#736A61]">{s.label}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-[20px] font-light leading-[1.5]">Improve health while relaxing.</p>
            <p className="mt-[16px] text-[15px] leading-[1.7] text-[#736A61]">
              Warm steam eases tense muscles, supports circulation and helps the mind switch off. No booking, no commute, no crowded spa — just a short ritual at home, whenever the day asks for it.
            </p>
            <div className="mt-[32px] flex flex-wrap items-center gap-[16px]">
              <a href="#" className="flex items-center gap-[10px] rounded-full bg-[#27221A] px-[26px] py-[15px] text-[11px] font-medium uppercase tracking-[0.16em] text-[#FCF6EC] transition hover:bg-[#B98A63]">
                {ctaLabel} <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
              <a href="#" className="group flex items-center gap-[10px] text-[11px] font-medium uppercase tracking-[0.16em]">
                How it works
                <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#27221A]/30 transition group-hover:bg-[#D7AF96]">
                  <ArrowRight size={16} strokeWidth={1.5} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
