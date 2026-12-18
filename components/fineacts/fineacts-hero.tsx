// Fine Acts — Hero: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export type FineActsHeroProps = { lineOne?: string; lineTwo?: string; phrases?: string[]; smallText?: string; ctaLabel?: string };

export default function FineActsHero({ lineOne = "We make", lineTwo = "brands", phrases = ["impossible to ignore", "worth talking about", "ready for change"], smallText = "An independent creative studio for ambitious teams.", ctaLabel = "See our work" }: FineActsHeroProps) {
  const [index, setIndex] = useState(0);
  useEffect(() => { const id = setInterval(() => setIndex((v) => (v + 1) % phrases.length), 2400); return () => clearInterval(id); }, [phrases.length]);
  return (
    <section className="font-fineacts flex min-h-screen flex-col justify-between bg-[#050505] px-6 pb-8 pt-24 text-[#FFFFFF]">
      <h1 className="text-[64px] font-medium leading-[0.95] tracking-tight md:text-[110px]">
        <span className="block">{lineOne}</span><span className="block">{lineTwo}</span>
        <span className="font-fineacts-script block italic text-[#D98BD8]">{phrases[index]}</span>
      </h1>
      <div className="mt-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xs text-sm text-[#AFAFAF]">{smallText}</p>
        <div className="flex items-center gap-2 text-sm uppercase"><span>Scroll</span><ArrowDown size={18} className="animate-bounce" /></div>
        <a href="#" className="w-fit rounded-full border border-[#FFFFFF] px-6 py-3 text-sm hover:bg-[#FFB7F5] hover:text-[#050505]">{ctaLabel}</a>
      </div>
    </section>
  );
}
