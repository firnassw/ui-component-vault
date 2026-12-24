// Fine Acts — Stats: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";

export type FineActsStatsProps = { label?: string; items?: { label: string; value: string }[] };

export default function FineActsStats({ label = "We've been busy.", items = [{ label: "Projects shipped", value: "120" }, { label: "Clients helped", value: "64" }, { label: "Awards collected", value: "38" }, { label: "Countries reached", value: "19" }, { label: "Cups of coffee", value: "900" }] }: FineActsStatsProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="font-fineacts bg-[#FFB7F5] px-6 py-16 text-[#050505]">
      <p className="text-sm font-medium uppercase">{label}</p>
      <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
        <ul className="flex flex-col gap-4">
          {items.map((it, i) => <li key={it.label}><button onClick={() => setActive(i)} className="flex items-center gap-3 text-left text-3xl leading-tight md:text-4xl" style={{ color: active === i ? "#050505" : "#B98AAE" }}>{active === i && <span className="h-3 w-3 rounded-full bg-[#050505]" />}{it.label}</button></li>)}
        </ul>
        <div className="@container">
          <div className="text-[min(45cqw,320px)] font-bold leading-none">{items[active].value}<span className="align-top text-[0.5em]">+</span></div>
        </div>
      </div>
    </section>
  );
}
