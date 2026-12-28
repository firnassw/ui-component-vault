import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface LightVisionProps { body?: string; linkLabel?: string; }

export default function LightVision({
  body = "We envision a future where intelligent machines share the physical world with us — carrying, cooking, caring and building alongside people, shaped by the lives they are made for.",
  linkLabel = "About us",
}: LightVisionProps) {
  const [hover, setHover] = useState(false);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="relative overflow-hidden bg-[#DED4E6] px-4 py-20 text-[#101214] md:px-6 md:py-28">
      <div aria-hidden className="absolute -right-32 top-1/2 hidden aspect-square w-[520px] -translate-y-1/2 rounded-full border border-[#B8A5B8] lg:block" />
      <div aria-hidden className="absolute -right-16 top-1/2 hidden aspect-square w-[360px] -translate-y-1/2 rounded-full border border-dashed border-[#B8A5B8] lg:block" />
      <span aria-hidden className="absolute right-[180px] top-16 hidden h-4 w-4 border-2 border-[#FF9F37] lg:block" />
      <div className="relative mx-auto max-w-[1440px]">
        <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.16em] text-[#596375]">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F13426]" />03 / Vision
        </p>
        <h2 className="mt-8 text-[clamp(44px,8vw,120px)] font-medium leading-[0.95] tracking-[-0.035em]">
          Made for<br />Shaped by <span className="text-[#F13426]">Life</span>
        </h2>
        <p className="mt-10 max-w-[620px] text-[clamp(18px,2vw,24px)] leading-[1.4] text-[#596375]">{body}</p>
        <a
          href="#"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={`mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[16px] transition ${hover ? "bg-[#F13426] text-[#E3E2E0]" : "bg-[#101214] text-[#E3E2E0]"}`}
        >
          {linkLabel}
          <ArrowUpRight size={18} className={hover ? "translate-x-0.5 -translate-y-0.5 transition" : "transition"} />
        </a>
        <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="mt-14 text-[11px] uppercase tracking-[0.14em] text-[#596375]">
          x: 940 y: 61 · human first, always
        </p>
      </div>
    </section>
  );
}
