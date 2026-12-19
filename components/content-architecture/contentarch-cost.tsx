// Cost — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: angka dan rincian jam adalah placeholder generik, bukan data situs asli.

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export type ContentArchCostProps = { title?: string; subtitle?: string; totalHours?: number; unitLabel?: string; badge?: string; days?: { day: string; items: { label: string; hours: string }[] }[]; closingLabel?: string };

const DEFAULT_DAYS = [
  { day: "DAY 01", items: [{ label: "Content modelling", hours: "6h" }, { label: "Schema setup", hours: "4h" }] },
  { day: "DAY 02", items: [{ label: "Editor interface", hours: "7h" }, { label: "Preview wiring", hours: "3h" }] },
  { day: "DAY 03", items: [{ label: "Media pipeline", hours: "5h" }, { label: "Search indexing", hours: "4h" }] },
  { day: "DAY 04", items: [{ label: "Roles and access", hours: "4h" }, { label: "Migration scripts", hours: "3h" }] },
  { day: "DAY 05", items: [{ label: "Testing and polish", hours: "4h" }] },
];

export default function ContentArchCost({ title = "What building it yourself really costs", subtitle = "Placeholder subtext framing the estimate below as a rough, honest tally of setup work.", totalHours = 40, unitLabel = "HOURS OF SETUP", badge = "ESTIMATE", days = DEFAULT_DAYS, closingLabel = "ONGOING MAINTENANCE" }: ContentArchCostProps) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount((c) => (c >= totalHours ? totalHours : c + 1)), 30);
    return () => clearInterval(id);
  }, [totalHours]);
  return (
    <section className="font-tca bg-[#F1EEE4] px-6 py-20 text-[#1B1B1B] md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
        <p className="mt-5 max-w-xl leading-relaxed text-[#8A8578]">{subtitle}</p>
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-[120px] font-semibold leading-none tracking-tight md:text-[180px]">~{count}</p>
            <div className="mt-4 flex items-center gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em]">{unitLabel}</p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dotted border-[#8A8578] bg-[#FFFFFF] px-3 py-1 font-mono text-[10px] uppercase tracking-widest"><Clock className="h-3 w-3 text-[#FF7A00]" /> {badge}</span>
            </div>
          </div>
          <div className="rounded-md border border-dotted border-[#8A8578] bg-[#FFFFFF] p-6 font-mono text-[12px] uppercase tracking-wider">
            {days.map((group) => (
              <div key={group.day} className="mb-5 last:mb-0">
                <p className="mb-2 text-[#FF7A00]">{group.day}</p>
                {group.items.map((item) => (
                  <div key={item.label} className="flex items-baseline gap-2 py-1">
                    <span>{item.label}</span>
                    <span className="flex-1 border-b border-dotted border-[#8A8578]" />
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>
            ))}
            <div className="mt-6 flex items-baseline gap-2 border-t border-dashed border-[#8A8578] pt-4">
              <span>{closingLabel}</span>
              <span className="flex-1 border-b border-dotted border-[#8A8578]" />
              <span className="text-lg leading-none">∞</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
