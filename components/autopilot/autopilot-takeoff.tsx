// Takeoff — clean-room rebuild of the Autopilot comparison section; placeholder copy, CSS bar chart.
import { ArrowRight } from "lucide-react";

export interface AutopilotTakeoffProps {
  headline?: string;
  ctaLabel?: string;
  oldWay?: string;
  newWay?: string;
  footnote?: string;
  bars?: { label: string; value: number; highlight?: boolean }[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotTakeoff({
  headline = "It's your time to take off.",
  ctaLabel = "Become a Pilot today",
  oldWay = "Bill Ackman took 10 years to raise $56M.",
  newWay = "$1B allocated to Pilots in less than a year",
  footnote = "Figures are illustrative placeholders. Investing involves risk, including possible loss of principal.",
  bars = [
    { label: "Year 1", value: 12 },
    { label: "Year 3", value: 26 },
    { label: "Year 5", value: 38 },
    { label: "Year 8", value: 47 },
    { label: "Year 10", value: 56 },
    { label: "Pilots", value: 100, highlight: true },
  ],
}: AutopilotTakeoffProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[680px] text-[40px] font-medium leading-[1.0] tracking-tight md:text-[64px]">{headline}</h2>
        <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[#F1F2F3] px-6 py-3 text-[14px] font-medium text-[#0D0D0D] transition hover:bg-white">
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-[24px] border border-[#222222] bg-[#141414] p-6 md:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#EA384C]">The old way</p>
          <p className="mt-4 text-[28px] font-medium leading-[1.1] tracking-tight text-[#DCDDE0] md:text-[36px]">{oldWay}</p>
        </div>
        <div className="rounded-[24px] border border-[#222222] bg-[#151515] p-6 md:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#3CBE69]">The Pilot way</p>
          <p className="mt-4 text-[28px] font-medium leading-[1.1] tracking-tight md:text-[36px]">{newWay}</p>
        </div>
      </div>

      <div className="mt-4 rounded-[24px] border border-[#222222] bg-[#141414] p-6 md:p-8">
        <div className="flex h-[220px] items-end gap-3 md:gap-6" role="img" aria-label="Bar chart comparing capital raised the old way versus allocated to Pilots">
          {bars.map((bar) => (
            <div key={bar.label} className="flex flex-1 flex-col items-center gap-3">
              <span className={`text-[11px] font-medium tabular-nums ${bar.highlight ? "text-[#3CBE69]" : "text-[#DCDDE0]"}`}>
                {bar.highlight ? "$1B" : `$${bar.value}M`}
              </span>
              <div
                className={`w-full rounded-t-[10px] ${bar.highlight ? "bg-[#3CBE69]" : "bg-[#222222]"}`}
                style={{ height: `${Math.max(10, bar.value * 1.6)}px` }}
              />
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#DCDDE0]">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-5 max-w-[640px] text-[12px] leading-relaxed text-[#DCDDE0]">{footnote}</p>
    </section>
  );
}
