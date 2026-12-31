import { Brush, Type } from "lucide-react";
export interface ColdAboutProps { title?: string; body?: string; credit?: string; }
export default function ColdAbout({ title = "About", body = "It started as a visual experiment: a painting that comes to life in the browser. To give it a purpose, it became a story for a cold-night helpline.", credit = "Typefaces: TeX Gyre Heros Condensed · EMS Felix" }: ColdAboutProps) {
  return (
    <section className="w-full bg-[#F5F3F0] px-[16px] py-[72px] text-[#471700] md:px-[40px] md:py-[100px]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1240px] gap-[44px] lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#B8433A]">Behind the painting</p>
          <h2 className="mt-[16px] text-[clamp(44px,6vw,88px)] font-bold uppercase leading-[0.96]">{title}</h2>
          <Brush size={36} className="mt-[28px] text-[#B8433A]" />
        </div>
        <div>
          <p className="text-[clamp(22px,2.6vw,32px)] leading-[1.4]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
          <p className="mt-[24px] max-w-[560px] text-[17px] leading-[1.6] text-[#471700]/75" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>An independent awareness piece — not affiliated with the helpline it points to. Every call still goes to the people who can actually check on someone tonight.</p>
          <div className="mt-[36px] flex items-center gap-[12px] border-t border-[#471700]/15 pt-[22px] text-[14px] text-[#471700]/70">
            <Type size={18} className="shrink-0 text-[#B8433A]" /><span>{credit}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
