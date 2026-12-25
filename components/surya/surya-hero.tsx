import { useState } from "react";
import { ArrowDown } from "lucide-react";

interface SuryaHeroProps { name?: string; role?: string; }

export default function SuryaHero({ name = "SURYA ADITYA", role = "a web developer" }: SuryaHeroProps) {
  const [hover, setHover] = useState(false);
  return (
    <section style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="relative overflow-hidden bg-[#000000] px-5 pb-10 pt-4 text-[#FFFFFF] sm:px-8">
      <h1 className="whitespace-nowrap text-center text-[clamp(52px,13.2vw,196px)] font-bold uppercase leading-[0.82] tracking-[-0.025em]">{name}</h1>
      <div className="mx-auto mt-5 grid max-w-[1440px] gap-4 text-[11px] font-bold uppercase leading-[1.4] md:grid-cols-12">
        <p className="md:col-span-4"><span className="mr-2 text-[#FFFFFF]/50">Info:</span>He creates experiences through code and creative technology, exploring what a website can be and how it can feel.</p>
        <nav className="flex gap-4 md:col-span-5 md:justify-center"><span className="text-[#FFFFFF]/50">Nav.:</span><a href="#">Home</a><a href="#" className="text-[#75FE4F]">Projects (15)</a><a href="#">About</a></nav>
        <p className="md:col-span-3 md:text-right">©2026</p>
      </div>
      <div className="mx-auto mt-24 grid max-w-[980px] items-end gap-6 text-center md:mt-36 md:grid-cols-[1fr_auto_1fr] md:text-left">
        <p className="text-[clamp(18px,2.4vw,30px)] font-bold uppercase leading-[1.02] md:text-right">Surya Aditya is<br />born in Bali, Indonesia,</p>
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="mx-auto w-[150px]">
          <span className="block text-[44px] font-bold leading-[0.8] tracking-[-0.05em]">SA</span>
          <span className={`relative mt-2 block h-[190px] overflow-hidden transition-colors ${hover ? "bg-[#75FE4F]" : "bg-[#FFFFFF]"}`}>
            <span className="absolute bottom-0 left-1/2 h-[150px] w-[62px] -translate-x-1/2 rounded-t-full bg-[#000000]" />
            <span className="absolute bottom-[128px] left-1/2 h-[42px] w-[42px] -translate-x-1/2 rounded-full bg-[#000000]" />
          </span>
        </button>
        <p className="text-[clamp(18px,2.4vw,30px)] font-bold uppercase leading-[1.02]">{role}<br />who has been working<br />independently since 2022.</p>
      </div>
      <p className="mt-16 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]/60">Scroll <ArrowDown size={14} className="text-[#75FE4F]" /></p>
    </section>
  );
}
