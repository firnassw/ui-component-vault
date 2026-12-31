import { ArrowDown, Phone } from "lucide-react";
export interface ColdHeroProps { title?: string; body?: string; cta?: string; }
export default function ColdHero({ title = "A call for help", body = "On cold nights, not everyone can call for help. But you can do what others can’t.", cta = "See how to help" }: ColdHeroProps) {
  return (
    <section className="relative flex min-h-[780px] w-full flex-col overflow-hidden px-[16px] py-[24px] text-[#471700] md:px-[40px]" style={{ background: "linear-gradient(180deg,#B9C4DE 0%,#D8C9D8 34%,#EAD3D3 58%,#C3CFE6 82%,#F5F3F0 100%)", fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.4px, transparent 1.4px), radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "130px 130px, 74px 74px", backgroundPosition: "0 0, 36px 48px", opacity: 0.75 }} />
      <svg aria-hidden viewBox="0 0 300 520" className="pointer-events-none absolute bottom-0 left-1/2 h-[78%] -translate-x-1/2 opacity-90"><path d="M150 0 L196 96 L168 92 L226 188 L192 182 L258 300 L214 292 L286 430 L196 420 L206 520 L94 520 L104 420 L14 430 L86 292 L42 300 L108 182 L74 188 L132 92 L104 96 Z" fill="#8FA8CC"/><path d="M150 40 L186 118 L162 112 L212 198 L184 192 L240 296 L202 288 L262 404 L176 396 L182 520 L118 520 L124 396 L38 404 L98 288 L60 296 L116 192 L88 198 L138 112 L114 118 Z" fill="#A9BEDD" opacity="0.75"/></svg>
      <div className="relative flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.18em]">
        <span className="flex items-center gap-[8px]"><Phone size={15} /> Cold-night helpline</span><span>EN · DE</span>
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="max-w-[1100px] text-[clamp(64px,13vw,210px)] font-bold uppercase leading-[0.92] tracking-[-0.01em]">{title}</h1>
        <p className="mt-[28px] max-w-[520px] text-[19px] leading-[1.45] md:text-[22px]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
        <a href="#help" className="mt-[32px] flex items-center gap-[10px] rounded-full bg-[#471700] px-[26px] py-[15px] text-[13px] font-bold uppercase tracking-[0.16em] text-[#F5F0E3] transition hover:bg-[#B8433A]">{cta} <ArrowDown size={16} /></a>
      </div>
      <p className="relative text-center text-[12px] uppercase tracking-[0.2em]">Scroll — the story continues</p>
    </section>
  );
}
