// Loket Route Picker: choose two ports from the fields or straight on the chart, and see the
// quickest way between them. Ports and crossing times are made up: pass your own ports and crossings.
import { useState } from "react";

export type LoketPort = { id: string; name: string; x: number; y: number; align?: "left" | "right"; above?: boolean };
export type LoketCrossing = [from: string, to: string, minutes: number];
export type LoketRoutePickerProps = {
  ports?: LoketPort[];
  crossings?: LoketCrossing[];
  initialFrom?: string;
  initialTo?: string;
  onChange?: (from: string, to: string) => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";

// x and y are percentages of the chart. align and above keep a name clear of the edges and the routes.
const PORTS: LoketPort[] = [
  { id: "lindu", name: "Muara Lindu", x: 10, y: 54, align: "left" },
  { id: "sela", name: "Tanjung Sela", x: 34, y: 22, above: true },
  { id: "karang", name: "Pulau Karang", x: 35, y: 80 },
  { id: "lentera", name: "Batu Lentera", x: 60, y: 50 },
  { id: "banyu", name: "Teluk Banyu", x: 88, y: 24, align: "right", above: true },
  { id: "ombak", name: "Pasir Ombak", x: 88, y: 76, align: "right" },
];
const CROSSINGS: LoketCrossing[] = [
  ["lindu", "sela", 55],
  ["lindu", "karang", 40],
  ["sela", "lentera", 45],
  ["karang", "lentera", 50],
  ["lentera", "banyu", 60],
  ["lentera", "ombak", 35],
  ["sela", "banyu", 95],
];
const LAND = [
  "M-5-5H9C14 4 7 10 10 19S18 29 15 37 8 45 11 53 18 62 13 71 5 80 8 88 12 98 9 105H-5Z",
  "M26 13C27 5 35 3 40 7S46 18 41 23 32 27 29 22 25 18 26 13Z",
  "M26 87C27 80 37 77 42 82S46 93 40 96 31 99 28 95 25 91 26 87Z",
  "M56 42C57 35 65 33 68 38S70 49 64 52 57 53 56 49 55 45 56 42Z",
  "M105-5H81C77 2 85 7 84 13S90 22 95 27 101 23 105 28Z",
  "M105 63C97 61 95 68 90 72S83 79 86 86 82 97 84 105H105Z",
];

const duration = (minutes: number) => [minutes >= 60 && `${Math.floor(minutes / 60)} h`, minutes % 60 && `${minutes % 60} min`].filter(Boolean).join(" ");

/** Shortest path by crossing time. Returns the ports in order, or an empty list when no boat connects them. */
function quickest(from: string, to: string, crossings: LoketCrossing[]) {
  const reached = new Map([[from, { minutes: 0, path: [from] }]]);
  const done = new Set<string>();
  while (true) {
    const next = [...reached].filter(([id]) => !done.has(id)).toSorted((a, b) => a[1].minutes - b[1].minutes)[0];
    if (!next) return { minutes: 0, path: [] };
    const [here, trip] = next;
    if (here === to) return trip;
    done.add(here);
    for (const [a, b, minutes] of crossings) {
      const there = a === here ? b : b === here ? a : null;
      if (there && trip.minutes + minutes < (reached.get(there)?.minutes ?? Infinity))
        reached.set(there, { minutes: trip.minutes + minutes, path: [...trip.path, there] });
    }
  }
}

export default function LoketRoutePicker({
  ports = PORTS,
  crossings = CROSSINGS,
  initialFrom = "lindu",
  initialTo = "ombak",
  onChange,
}: LoketRoutePickerProps) {
  const [trip, setTrip] = useState({ from: initialFrom, to: initialTo });
  const [editing, setEditing] = useState<"from" | "to">("from");
  const portOf = (id: string) => ports.find((port) => port.id === id)!;
  const { minutes, path } = quickest(trip.from, trip.to, crossings);
  const line = (ids: string[]) => ids.map((id, i) => `${i ? "L" : "M"}${portOf(id).x} ${portOf(id).y}`).join("");

  const change = (end: "from" | "to", id: string) => {
    const other = end === "from" ? "to" : "from";
    // Picking the port at the other end swaps the two instead of leaving a trip to nowhere.
    const next = { ...trip, [end]: id, ...(trip[other] === id && { [other]: trip[end] }) };
    setTrip(next);
    onChange?.(next.from, next.to);
  };

  return (
    <section className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 border-2 border-[#1B2A7A] bg-white @4xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="flex flex-col p-5 @4xl:border-r-2 @4xl:border-[#1B2A7A] @4xl:p-6">
          <h2 className="text-2xl leading-tight font-bold">Where to?</h2>
          <div className="relative mt-4 border-2 border-[#1B2A7A]">
            {(["from", "to"] as const).map((end) => (
              <label key={end} className={`relative block cursor-pointer px-3 pt-2 pb-1 first:border-b-2 first:border-[#1B2A7A] focus-within:shadow-[inset_0_0_0_3px_#1B2A7A] ${editing === end ? "bg-[#FFE27A]" : "bg-white"}`}>
                <span className="block text-[15px]">{end === "from" ? "From" : "To"}</span>
                <select
                  value={trip[end]}
                  onFocus={() => setEditing(end)}
                  onChange={(event) => change(end, event.target.value)}
                  className="h-11 w-full cursor-pointer appearance-none truncate bg-transparent pr-14 text-xl font-bold outline-none"
                >
                  {ports.map((port) => (
                    <option key={port.id} value={port.id}>{port.name}</option>
                  ))}
                </select>
              </label>
            ))}
            <button
              type="button"
              aria-label="Swap from and to"
              onClick={() => change("from", trip.to)}
              className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 border-[#1B2A7A] bg-white hover:bg-[#1B2A7A] hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]"
            >
              <svg viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-2" aria-hidden="true">
                <path d="M6 17V4M2.5 7.5 6 4l3.5 3.5M14 3v13M10.500 12.500 14 16l3.500-3.500" />
              </svg>
            </button>
          </div>

          <div aria-live="polite" className="mt-6 @4xl:mt-auto @4xl:pt-8">
            {path.length ? (
              <>
                <p style={{ fontFamily: FIGURES }} className="text-6xl leading-none font-extrabold">{duration(minutes)}</p>
                <p className="mt-1 text-[17px]">
                  {path.length === 2 ? "Direct, no stops." : `Calls at ${path.slice(1, -1).map((id) => portOf(id).name).join(" and ")}.`}
                </p>
              </>
            ) : (
              <p className="text-[17px]">No boat connects these two ports. Pick another one.</p>
            )}
          </div>
        </div>

        <div className="relative order-first h-[340px] overflow-hidden border-b-2 border-[#1B2A7A] bg-[#FFE27A] @4xl:order-none @4xl:h-[480px] @4xl:border-b-0">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <path d={LAND.join("")} className="fill-white" />
            {crossings.map(([a, b]) => (
              <path key={a + b} d={line([a, b])} className="stroke-[#1B2A7A] [stroke-dasharray:2_7] [stroke-width:2.5px]" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ))}
            {path.slice(1).map((id, i) => (
              <path
                key={path.join() + id}
                d={line([path[i], id])}
                className="stroke-[#1B2A7A] opacity-100 transition-opacity duration-300 [stroke-width:8px] motion-reduce:transition-none starting:opacity-0"
                style={{ transitionDelay: i * 160 + "ms" }}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {ports.map((port) => {
            const end = port.id === trip.from ? "From" : port.id === trip.to ? "To" : null;
            return (
              <button
                key={port.id}
                type="button"
                aria-label={`${port.name}${end ? `, ${end.toLowerCase()}` : ""}. Set as ${editing}.`}
                onClick={() => {
                  change(editing, port.id);
                  setEditing(editing === "from" ? "to" : "from");
                }}
                style={{ left: port.x + "%", top: port.y + "%" }}
                className="group absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-3 focus-visible:outline-[#1B2A7A]"
              >
                <span
                  className={`grid place-items-center rounded-full border-[#1B2A7A] text-[13px] leading-none font-bold transition-transform group-hover:scale-125 motion-reduce:transition-none ${
                    end ? "size-9 border-0 bg-[#1B2A7A] text-white" : path.includes(port.id) ? "size-5 border-[6px] bg-white" : "size-4 border-[3px] bg-white"
                  }`}
                >
                  {end}
                </span>
                <span
                  className={`absolute bg-white px-1.5 py-1 text-base leading-none whitespace-nowrap ${port.above ? "bottom-full" : "top-full"} ${end ? "font-extrabold" : "font-semibold"} ${
                    port.align === "left" ? "left-0" : port.align === "right" ? "right-0" : ""
                  }`}
                >
                  {port.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
