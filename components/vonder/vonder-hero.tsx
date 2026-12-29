import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface VonderHeroProps { brand?: string; tagline?: string; ctaLabel?: string; }

export default function VonderHero({ brand = "VONDER", tagline = "Your frame. Your lenses. Your data.", ctaLabel = "Be first to preorder" }: VonderHeroProps) {
  const [hover, setHover] = useState(false);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="relative overflow-hidden bg-[#8A939B] text-[#EFEEE9]">
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg,#97A0A7 0%,#8A939B 46%,#767F87 100%)" }} />
      <div className="relative mx-auto min-h-[760px] max-w-[1440px] px-4 pb-10 pt-6 md:min-h-[880px] md:px-6">
        <h1 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="relative z-0 whitespace-nowrap text-center text-[clamp(92px,19.5vw,300px)] font-normal leading-[0.82] tracking-[-0.015em] text-[#EFEEE9]">{brand}</h1>

        {/* Editorial profile silhouette — abstract, no facial detail */}
        <svg aria-hidden viewBox="0 0 520 720" className="absolute left-1/2 top-[13%] z-10 h-[620px] w-auto -translate-x-1/2 md:h-[700px]">
          <defs>
            <linearGradient id="vskin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C8A58C" /><stop offset=".55" stopColor="#A97F63" /><stop offset="1" stopColor="#7E5A44" /></linearGradient>
            <linearGradient id="vhair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2320" /><stop offset="1" stopColor="#14100E" /></linearGradient>
            <linearGradient id="vlens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2B2F33" /><stop offset=".5" stopColor="#0F0F0F" /><stop offset="1" stopColor="#1C1F21" /></linearGradient>
          </defs>
          {/* hair mass */}
          <path d="M260 18 C150 18 96 108 104 226 C108 300 92 372 70 452 L150 452 C140 360 150 300 168 252 L352 252 C370 300 380 360 370 452 L450 452 C428 372 412 300 416 226 C424 108 370 18 260 18Z" fill="url(#vhair)" />
          {/* neck + shoulders */}
          <path d="M218 430 L218 540 C218 578 178 596 118 616 C62 634 34 668 24 720 L496 720 C486 668 458 634 402 616 C342 596 302 578 302 540 L302 430 C282 452 238 452 218 430Z" fill="url(#vskin)" />
          <path d="M24 720 C34 668 62 634 118 616 C160 602 196 590 214 568 L306 568 C324 590 360 602 402 616 C458 634 486 668 496 720Z" fill="#1C1F21" />
          {/* face oval */}
          <path d="M260 72 C182 72 146 138 150 228 C153 306 178 392 220 438 C242 462 278 462 300 438 C342 392 367 306 370 228 C374 138 338 72 260 72Z" fill="url(#vskin)" />
          {/* soft shadow side */}
          <path d="M260 72 C338 72 374 138 370 228 C367 306 342 392 300 438 C286 453 272 460 260 461Z" fill="#000" opacity="0.10" />
          {/* hairline sweep */}
          <path d="M150 210 C146 110 196 54 260 54 C324 54 374 110 370 210 C348 132 312 96 260 96 C208 96 172 132 150 210Z" fill="url(#vhair)" />
          {/* sunglasses */}
          <g>
            <path d="M128 238 L392 238" stroke="#0F0F0F" strokeWidth="10" strokeLinecap="round" />
            <rect x="140" y="228" width="104" height="78" rx="20" fill="url(#vlens)" />
            <rect x="276" y="228" width="104" height="78" rx="20" fill="url(#vlens)" />
            <path d="M244 248 C252 240 268 240 276 248" fill="none" stroke="#0F0F0F" strokeWidth="9" strokeLinecap="round" />
            <path d="M140 244 L104 232 M380 244 L416 232" stroke="#0F0F0F" strokeWidth="9" strokeLinecap="round" />
            <path d="M162 238 L196 238 L172 296 L150 296Z" fill="#EFEEE9" opacity="0.14" />
            <path d="M298 238 L332 238 L308 296 L286 296Z" fill="#EFEEE9" opacity="0.14" />
            <circle cx="388" cy="252" r="4" fill="#0034DE" />
          </g>
          {/* minimal nose / lips shading */}
          <path d="M260 306 C254 332 250 348 246 360 C254 368 266 368 274 360" fill="none" stroke="#7E5A44" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          <path d="M232 398 C248 390 272 390 288 398 C272 410 248 410 232 398Z" fill="#8A5A4A" opacity="0.8" />
        </svg>

        <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="absolute right-4 top-[30%] z-20 max-w-[220px] text-right text-[clamp(28px,3.4vw,48px)] italic leading-[1.05] md:right-6">Intelligent<br />Eyewear</p>
        <p className="absolute left-4 top-[34%] z-20 hidden max-w-[200px] text-[12px] uppercase leading-[1.7] tracking-[0.18em] text-[#EFEEE9]/80 md:left-6 lg:block">Antwerp · Basel · Oslo<br />Six models</p>

        <div className="absolute inset-x-4 bottom-10 z-20 flex flex-col items-center text-center md:inset-x-6">
          <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(34px,4.6vw,64px)] italic leading-none">Made for Your Mind</p>
          <p className="mt-4 text-[14px] tracking-[0.04em] text-[#EFEEE9]/90 md:text-[16px]">{tagline}</p>
          <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={`mt-7 flex items-center gap-3 rounded-full px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] transition ${hover ? "bg-[#0F0F0F] text-[#EFEEE9]" : "bg-[#FFFFFF] text-[#0F0F0F]"}`}>
            {ctaLabel} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
