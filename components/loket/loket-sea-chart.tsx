// Loket Sea Chart: wave height through the day against each vessel's limit, so you can see which
// sailings will wait. Drag, hover or use the arrow keys to read any time. The forecast is made up.
import { useId, useState } from "react";

export type LoketVessel = { name: string; limit: number; sailings: string[] };
export type LoketSeaChartProps = {
  startHour?: number;
  waves?: number[];
  vessels?: LoketVessel[];
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";

const WAVES = [0.6, 0.6, 0.7, 0.8, 1, 1.3, 1.6, 1.9, 2.3, 2.7, 2.5, 2.1, 1.7, 1.4, 1.2, 1, 0.9]; // Metres, one per hour.
const VESSELS: LoketVessel[] = [
  { name: "Fast boat", limit: 1.5, sailings: ["06:00", "08:30", "11:00", "13:30", "16:00", "18:30"] },
  { name: "Car ferry", limit: 2.5, sailings: ["07:00", "10:30", "14:00", "17:30"] },
];

const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export default function LoketSeaChart({ startHour = 5, waves = WAVES, vessels = VESSELS }: LoketSeaChartProps) {
  const [vessel, setVessel] = useState(vessels[0]);
  const [time, setTime] = useState(() => minutesOf(vessels[0].sailings[3] ?? vessels[0].sailings[0]));
  const id = useId();

  const start = startHour * 60;
  const end = start + (waves.length - 1) * 60;
  const top = Math.ceil(Math.max(...waves, ...vessels.map(({ limit }) => limit)) + 0.2);
  const x = (minutes: number) => ((minutes - start) / (end - start)) * 100;
  const y = (metres: number) => 100 - (metres / top) * 100;

  // The curve, the readout and the verdicts all use this one function, so they always agree.
  const waveAt = (minutes: number) => {
    const position = Math.min(waves.length - 1, Math.max(0, (minutes - start) / 60));
    const hour = Math.min(waves.length - 2, Math.floor(position));
    const t = position - hour;
    const [a, b, c, d] = [hour - 1, hour, hour + 1, hour + 2].map((i) => waves[Math.min(waves.length - 1, Math.max(0, i))]);
    // Catmull-Rom: a smooth line that still passes through every forecast hour.
    return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  };
  const tooRough = (minutes: number) => waveAt(minutes) > vessel.limit;
  const verdict = (minutes: number) => {
    if (!tooRough(minutes)) return "Sails";
    for (let later = minutes; later <= end; later += 10) if (!tooRough(later)) return `Waits until ${clock(later)}`;
    return "Waits past " + clock(end);
  };

  const samples = Array.from({ length: (end - start) / 10 + 1 }, (_, i) => start + i * 10);
  const curve = samples.map((minutes, i) => `${i ? "L" : "M"}${x(minutes).toFixed(2)} ${y(waveAt(minutes)).toFixed(2)}`).join("");
  const waiting = vessel.sailings.filter((sailing) => tooRough(minutesOf(sailing))).length;
  const rough = tooRough(time);

  return (
    <section className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[1080px] border-2 border-[#1B2A7A] bg-white">
        <div className="grid gap-x-10 gap-y-4 p-5 @3xl:grid-cols-[1fr_auto] @3xl:items-end @3xl:p-7 @3xl:pb-5">
          <div>
            <h2 className="max-w-[20ch] text-3xl leading-[1.05] font-bold text-balance @3xl:text-4xl">
              {waiting ? `${waiting} of ${vessel.sailings.length} sailings will wait for calmer water` : "Every sailing leaves on time"}
            </h2>
            <div role="group" aria-label="Vessel" className="mt-3 flex flex-wrap gap-x-6">
              {vessels.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={option === vessel}
                  onClick={() => setVessel(option)}
                  className={`min-h-11 cursor-pointer text-[17px] decoration-[3px] underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-[#1B2A7A] ${option === vessel ? "font-bold underline" : "text-[#444F8E]"}`}
                >
                  {`${option.name}, up to ${option.limit} m`}
                </button>
              ))}
            </div>
          </div>
          <p className="flex items-end gap-4 @3xl:w-[250px]">
            <span style={{ fontFamily: FIGURES }} className={`text-[88px] leading-[0.76] font-extrabold tabular-nums ${rough ? "text-[#C4261D]" : ""}`}>
              {waveAt(time).toFixed(1)}
              <span className="ml-1 text-4xl font-bold">m</span>
            </span>
            <span className="text-[17px] leading-tight">
              <strong className="block text-xl tabular-nums">{clock(time)}</strong>
              {rough ? "Too rough" : "Fine to sail"}
            </span>
          </p>
        </div>

        <div
          className="relative h-[240px] border-y-2 border-[#1B2A7A] bg-[#DDE3F5]/45 has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-[#1B2A7A] @3xl:h-[320px]"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const at = start + ((event.clientX - box.left) / box.width) * (end - start);
            setTime(Math.min(end, Math.max(start, Math.round(at / 10) * 10)));
          }}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <defs>
              <clipPath id={id}>
                <rect width="100" height={y(vessel.limit)} />
              </clipPath>
            </defs>
            {Array.from({ length: top - 1 }, (_, i) => (
              <path key={i} d={`M0 ${y(i + 1)}H100`} className="stroke-[#A9B4DE]" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={`${curve}L100 100L0 100Z`} className="fill-[#1B2A7A]" />
            <path d={`${curve}L100 100L0 100Z`} className="fill-[#C4261D]" clipPath={`url(#${id})`} />
            <path d={`M0 ${y(vessel.limit)}H100`} className="stroke-white [stroke-width:5px]" vectorEffect="non-scaling-stroke" />
            <path d={`M0 ${y(vessel.limit)}H100`} className="stroke-[#C4261D] [stroke-dasharray:9_5] [stroke-width:2.5px]" vectorEffect="non-scaling-stroke" />
            <path d={`M${x(time)} 0V100`} className="stroke-[#FFE27A] [stroke-width:3px]" vectorEffect="non-scaling-stroke" />
            <path d={`M${x(time)} 0V${y(waveAt(time))}`} className="stroke-[#1B2A7A] [stroke-width:2px]" vectorEffect="non-scaling-stroke" />
          </svg>
          {Array.from({ length: top - 1 }, (_, i) => (
            <span key={i} style={{ top: y(i + 1) + "%" }} className="absolute right-2 -translate-y-full text-[15px] text-[#444F8E]">{i + 1} m</span>
          ))}
          <span style={{ top: y(vessel.limit) + "%" }} className="absolute left-2 -translate-y-full bg-white px-1.5 text-[15px] font-bold text-[#C4261D]">Limit {vessel.limit} m</span>
          <span aria-hidden="true" style={{ left: x(time) + "%", top: y(waveAt(time)) + "%" }} className="absolute size-4 -translate-1/2 rounded-full border-[3px] border-[#1B2A7A] bg-[#FFE27A]" />
          <input
            type="range"
            aria-label="Time of day"
            aria-valuetext={`${clock(time)}, ${waveAt(time).toFixed(1)} metres, ${rough ? "too rough" : "fine to sail"}`}
            min={start}
            max={end}
            step={10}
            value={time}
            onChange={(event) => setTime(event.target.valueAsNumber)}
            className="absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0"
          />
        </div>

        <ul className="grid grid-cols-2 gap-px bg-[#1B2A7A] @2xl:flex">
          {vessel.sailings.map((sailing) => {
            const minutes = minutesOf(sailing);
            const waits = tooRough(minutes);
            return (
              <li key={sailing} className="flex bg-white last:odd:col-span-2 @2xl:flex-1">
                <button
                  type="button"
                  aria-pressed={time === minutes}
                  onClick={() => setTime(minutes)}
                  className={`flex w-full cursor-pointer flex-col items-start px-4 pt-3 pb-4 text-left hover:bg-[#FFE27A] focus-visible:relative focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#1B2A7A] ${time === minutes ? "bg-[#FFE27A]" : waits ? "bg-[#F9C3D0]" : ""}`}
                >
                  <span style={{ fontFamily: FIGURES }} className="block text-4xl leading-none font-extrabold tabular-nums">{sailing}</span>
                  <span className="mt-1 block text-base leading-tight font-bold">{verdict(minutes)}</span>
                  <span className="block text-[15px] tabular-nums">{waveAt(minutes).toFixed(1)} m waves</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
