// Hall of Fame — clean-room rebuild of the Autopilot investing legends section; placeholder copy.
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface AutopilotHallOfFameProps {
  eyebrow?: string;
  headline?: string;
  body?: string;
  linkLabel?: string;
  legends?: { name: string; note: string }[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotHallOfFame({
  eyebrow = "Hall of Fame",
  headline = "Investing Legends",
  body = "We want to honor legendary investors whose ideas shaped how the world thinks about markets — and inspire the next generation of Pilots.",
  linkLabel = "Explore investor Hall of Fame",
  legends = [
    { name: "Warren Buffett", note: "Value investing" },
    { name: "Ken Griffin", note: "Quantitative markets" },
    { name: "Jim Simons", note: "Systematic trading" },
    { name: "Benjamin Graham", note: "Margin of safety" },
    { name: "John Neff", note: "Contrarian value" },
  ],
}: AutopilotHallOfFameProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#3CBE69]">{eyebrow}</p>
          <h2 className="mt-4 text-[40px] font-medium leading-[1.0] tracking-tight md:text-[64px]">{headline}</h2>
          <p className="mt-5 max-w-[440px] text-[16px] leading-relaxed text-[#DCDDE0]">{body}</p>
          <a href="#" className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#222222] bg-[#141414] px-6 py-3 text-[14px] font-medium transition hover:border-[#F1F2F3]">
            {linkLabel} <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div>
          {legends.map((legend, i) => (
            <a
              key={legend.name}
              href="#"
              className={`group flex items-center gap-4 border-t border-[#222222] px-2 py-5 transition hover:bg-[#141414] md:px-4 md:py-6 ${i === legends.length - 1 ? "border-b" : ""}`}
            >
              <span className="text-[11px] font-medium tabular-nums text-[#DCDDE0]">0{i + 1}</span>
              <span className="text-[26px] font-medium tracking-tight transition group-hover:translate-x-1 md:text-[38px]">{legend.name}</span>
              <span className="ml-auto hidden text-[11px] uppercase tracking-[0.16em] text-[#DCDDE0] sm:block">{legend.note}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#DCDDE0] opacity-0 transition group-hover:text-[#3CBE69] group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
