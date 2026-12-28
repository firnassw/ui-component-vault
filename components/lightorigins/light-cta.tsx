import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface LightCtaProps { title?: string; subtitle?: string; }

export default function LightCta({
  title = "Mind To Matter",
  subtitle = "We're intent on building intelligence across forms — and into life itself.",
}: LightCtaProps) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="relative overflow-hidden bg-[#151415] px-4 py-24 text-[#E3E2E0] md:px-6 md:py-36">
      <svg aria-hidden viewBox="0 0 1200 500" preserveAspectRatio="none" fill="none" stroke="#596375" className="absolute inset-0 h-full w-full opacity-60">
        <path d="M60 440 C 340 120, 760 60, 1140 300" strokeDasharray="2 7" strokeWidth="1.5" />
        <path d="M60 80 C 420 380, 820 440, 1140 120" strokeDasharray="2 7" strokeWidth="1.5" />
      </svg>
      <span aria-hidden className="absolute left-[12%] top-14 flex items-start gap-2">
        <span className="block h-4 w-4 border-2 border-[#FF9F37]" />
        <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] text-[#B8A5B8]">x: 230 y: 120</span>
      </span>
      <div className="relative mx-auto max-w-[1440px] text-center">
        <div className="mx-auto flex w-fit items-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#F13426] sm:h-20 sm:w-20">
            <span className="block h-[26px] w-[7px] bg-[#151415]" />
            <span className="absolute block h-[7px] w-[26px] bg-[#151415]" />
          </span>
          <span className="-ml-1 grid h-16 w-16 place-items-center rounded-full bg-[#F13426] sm:h-20 sm:w-20">
            <span className="block h-6 w-6 rounded-full bg-[#151415]" style={{ clipPath: "polygon(50% 0%,63% 32%,100% 38%,70% 62%,82% 100%,50% 76%,18% 100%,30% 62%,0% 38%,37% 32%)" }} />
          </span>
        </div>
        <h2 className="mt-10 text-[clamp(52px,11vw,168px)] font-medium leading-[0.92] tracking-[-0.035em]">{title}</h2>
        <p className="mx-auto mt-8 max-w-[620px] text-[clamp(18px,2.2vw,26px)] leading-[1.35] text-[#B8A5B8]">{subtitle}</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#"
            onMouseEnter={() => setHover("contact")}
            onMouseLeave={() => setHover(null)}
            className={`flex items-center gap-2 rounded-full px-7 py-3.5 text-[16px] transition ${hover === "contact" ? "bg-[#E3E2E0] text-[#101214]" : "bg-[#F13426] text-[#E3E2E0]"}`}
          >
            Contact Us <ArrowUpRight size={18} />
          </a>
          <a
            href="#"
            onMouseEnter={() => setHover("join")}
            onMouseLeave={() => setHover(null)}
            className={`flex items-center gap-2 rounded-full border px-7 py-3.5 text-[16px] transition ${hover === "join" ? "border-[#E3E2E0] bg-[#E3E2E0] text-[#101214]" : "border-[#596375] text-[#E3E2E0]"}`}
          >
            Join Us <span className="text-[#B8A5B8]">See Roles</span> <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
