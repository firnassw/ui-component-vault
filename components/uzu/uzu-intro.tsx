import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface UzuIntroProps { heading?: string; archiveLabel?: string; }

export default function UzuIntro({ heading = "A Creative Label for Thoughtful Ideas and Bold Expressions.", archiveLabel = "Archive" }: UzuIntroProps) {
  const [lang, setLang] = useState<"EN" | "JP">("EN");
  return (
    <section style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="bg-[#F2F2F2] px-5 py-20 text-[#020305] sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-t-2 border-[#020305] pt-4 text-[11px] font-bold uppercase tracking-[0.18em]">
          <span className="text-[#FF3C64]">{archiveLabel}</span>
          <span className="flex gap-3">{(["JP", "EN"] as const).map(l => <button key={l} onClick={() => setLang(l)} className={lang === l ? "text-[#FF3C64]" : "text-[#6A6A6A]"}>{l}</button>)}</span>
        </div>
        <h2 style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="mt-14 max-w-[1050px] text-[clamp(40px,6.4vw,92px)] leading-[1.02] tracking-[-0.02em]">{heading}</h2>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <p className="max-w-[560px] text-[17px] leading-[1.75] text-[#3C3C3C]">A Tokyo-based creative label providing creative direction and production for advertising and brand communication. Great ideas take shape when the right people come together, across branding, digital experiences, film, photography, spatial design and emerging technologies.</p>
          <p className="max-w-[560px] text-[15px] leading-[2] text-[#6A6A6A]">広告やブランドの企画・制作を手がける、東京を拠点としたクリエイティブレーベルです。プロジェクトごとに最適なチームを編成し、長く記憶される体験を生み出します。</p>
        </div>
        <a href="#" className="mt-14 inline-flex items-center gap-2 border-b-2 border-[#FF3C64] pb-1 text-[12px] font-bold uppercase tracking-[0.16em]">Like a vortex, work draws people in <ArrowUpRight size={16} className="text-[#FF3C64]" /></a>
      </div>
    </section>
  );
}
