// Loket Baggage: a ship that sinks as you add weight. The waterline reads the load on the hull scale,
// and the round load line touches the water exactly at the free allowance. Sample bags and prices.
import { useState } from "react";

export type LoketBaggageProps = {
  allowance?: number;
  perKilo?: number;
  blockKilos?: number;
  blockPrice?: number;
  onChange?: (kilos: number, price: number) => void;
};

type Bag = { id: number; name: string; kilos: number };

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]";
const STEP = `grid size-11 cursor-pointer place-items-center rounded-md text-2xl leading-none font-bold hover:bg-[#DDE3F5] active:bg-[#A9B4DE] disabled:cursor-not-allowed disabled:text-[#A9B4DE] disabled:hover:bg-transparent ${FOCUS}`;

const PRESETS:[name: string, kilos: number][] = [["Backpack", 6], ["Suitcase", 14], ["Cool box", 10], ["Folding bike", 12]];

// Drawing units: the water surface sits at y 200 and the load line at y 100 on the empty hull.
const WATER = 200;
const TRAVEL = 100;

const rupiah = (amount: number) => "Rp " + amount.toLocaleString("id-ID");

/** Cheapest mix of prepaid blocks and single kilos for the weight above the allowance. */
function cheapest(over: number, perKilo: number, blockKilos: number, blockPrice: number) {
  const options = Array.from({ length: Math.ceil(over / blockKilos) + 1 }, (_, blocks) => {
    const loose = Math.max(0, over - blocks * blockKilos);
    return { blocks, loose, price: blocks * blockPrice + loose * perKilo };
  });
  return options.toSorted((a, b) => a.price - b.price)[0];
}

export default function LoketBaggage({ allowance = 20, perKilo = 6000, blockKilos = 10, blockPrice = 45000, onChange }: LoketBaggageProps) {
  const [bags, setBags] = useState<Bag[]>([
    { id: 1, name: "Backpack", kilos: 6 },
    { id: 2, name: "Suitcase", kilos: 11 },
  ]);
  const total = bags.reduce((sum, bag) => sum + bag.kilos, 0);
  const over = Math.max(0, total - allowance);
  const extra = cheapest(over, perKilo, blockKilos, blockPrice);
  // Stop at 1.4 times the allowance so the deck stays above water. The number keeps counting.
  const sink = Math.min(total / allowance, 1.4) * TRAVEL;
  const scale = Array.from({ length: 6 }, (_, i) => (i * allowance) / 4);

  const update = (next: Bag[]) => {
    setBags(next);
    const kilos = next.reduce((sum, bag) => sum + bag.kilos, 0);
    onChange?.(kilos, cheapest(Math.max(0, kilos - allowance), perKilo, blockKilos, blockPrice).price);
  };
  const weigh = (id: number, kilos: number) =>
    update(bags.map((bag) => (bag.id === id ? { ...bag, kilos: Math.min(60, Math.max(1, Math.round(kilos) || 1)) } : bag)));

  return (
    <section className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 border-2 border-[#1B2A7A] bg-white @3xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative h-[260px] overflow-hidden border-b-2 border-[#1B2A7A] bg-[#FFE27A] @3xl:h-auto @3xl:min-h-[480px] @3xl:border-r-2 @3xl:border-b-0">
          <svg viewBox="0 -30 320 300" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 size-full overflow-visible" role="img" aria-label={`Ship loaded to ${total} of ${allowance} kilos`}>
            <defs>
              <clipPath id="loket-hull">
                <path d="M62 56H258C254 150 238 224 160 300 82 224 66 150 62 56Z" />
              </clipPath>
            </defs>
            <path d={`M-800 ${WATER}H1120V400H-800Z`} className="fill-[#DDE3F5]" />
            <g style={{ transform: `translateY(${sink}px)` }} className="transition-transform duration-700 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none">
              <path d="M138 14V-16M126-16H150" className="fill-none stroke-[#1B2A7A] [stroke-width:5]" strokeLinecap="round" />
              <path d="M186 14V-20L206-13 186-6" className="fill-[#F9C3D0] stroke-[#1B2A7A] [stroke-width:3]" strokeLinejoin="round" />
              <path d="M104 14H216L226 56H94Z" className="fill-white stroke-[#1B2A7A] [stroke-width:4]" strokeLinejoin="round" />
              <path d="M112 23H132L130 38H108ZM139 23H181V38H137ZM188 23H208L212 38H190Z" className="fill-[#1B2A7A]" />
              <g clipPath="url(#loket-hull)">
                <path d="M0 0H320V300H0Z" className="fill-[#1B2A7A]" />
                <path d={`M0 ${WATER - TRAVEL}H320V300H0Z`} className="fill-[#F9C3D0]" />
              </g>
              {scale.map((kilos) => {
                const y = WATER - (kilos / allowance) * TRAVEL;
                // The allowance sits on the edge between the two paints, so its number gets a dark plate.
                return (
                  <g key={kilos} className={kilos >= allowance ? "fill-white stroke-white" : "fill-[#1B2A7A] stroke-[#1B2A7A]"}>
                    {kilos === allowance && <rect x="206" y={y - 9} width="28" height="19" stroke="none" className="fill-[#1B2A7A]" />}
                    <path d={`M196 ${y}H206`} className="[stroke-width:2.5]" />
                    <text x="211" y={y + 5.5} stroke="none" style={{ fontFamily: FIGURES }} className="text-[17px] font-bold">{kilos}</text>
                  </g>
                );
              })}
              <g className="fill-none stroke-white [stroke-width:4]">
                <circle cx="130" cy={WATER - TRAVEL} r="17" className="fill-[#1B2A7A]" />
                <path d={`M104 ${WATER - TRAVEL}H156`} />
              </g>
            </g>
            <path d={`M-800 ${WATER}q10 5 20 0${"t20 0".repeat(95)}V400H-800Z`} className="fill-[#DDE3F5]/80 stroke-[#1B2A7A] [stroke-width:2.5]" />
          </svg>
        </div>

        <div className="p-5 @3xl:p-7">
          <div aria-live="polite">
            <h2 className="flex items-baseline gap-2">
              <span style={{ fontFamily: FIGURES }} className={`text-8xl leading-[0.8] font-extrabold tabular-nums ${over ? "text-[#C4261D]" : ""}`}>{total}</span>
              <span className="text-xl font-bold">of {allowance} kg free</span>
            </h2>
            <p className="mt-3 text-[17px] leading-snug">
              {over ? `${over} kg under water.` : total === allowance ? "Right on the line." : `Room for ${allowance - total} kg more.`}{" "}
              {over > 0 && (
                <>
                  Cheapest way to float it: {extra.blocks > 0 && `${extra.blocks} × ${blockKilos} kg block`}
                  {extra.blocks > 0 && extra.loose > 0 && " and "}
                  {extra.loose > 0 && `${extra.loose} kg at ${rupiah(perKilo)}`}, <strong>{rupiah(extra.price)}</strong>.
                </>
              )}
            </p>
          </div>

          <ul className="mt-5 border-t-2 border-[#1B2A7A]">
            {bags.map((bag) => (
              <li key={bag.id} className="flex flex-wrap items-center justify-end gap-x-1 border-b border-[#1B2A7A] py-1.5">
                <label htmlFor={`loket-bag-${bag.id}`} className="min-w-[96px] flex-1 text-lg leading-tight font-semibold">{bag.name}</label>
                <div className="flex items-center">
                  <button type="button" aria-label={`One kilo less, ${bag.name}`} disabled={bag.kilos === 1} onClick={() => weigh(bag.id, bag.kilos - 1)} className={STEP}>−</button>
                  <span className="flex items-baseline text-[15px]">
                    <input
                      id={`loket-bag-${bag.id}`}
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={60}
                      value={bag.kilos}
                      onChange={(event) => weigh(bag.id, event.target.valueAsNumber)}
                      onFocus={(event) => event.target.select()}
                      style={{ fontFamily: FIGURES }}
                      className={`h-11 w-9 rounded-md bg-transparent text-center text-3xl leading-none font-bold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none ${FOCUS}`}
                    />
                    kg
                  </span>
                  <button type="button" aria-label={`One kilo more, ${bag.name}`} disabled={bag.kilos === 60} onClick={() => weigh(bag.id, bag.kilos + 1)} className={STEP}>+</button>
                  <button
                    type="button"
                    aria-label={`Remove ${bag.name}`}
                    onClick={() => update(bags.filter((other) => other !== bag))}
                    className={`grid size-11 cursor-pointer place-items-center rounded-md text-[#444F8E] hover:bg-[#F9C3D0] hover:text-[#1B2A7A] ${FOCUS}`}
                  >
                    <svg viewBox="0 0 20 20" className="size-4 stroke-current stroke-[2.5]" aria-hidden="true">
                      <path d="m3 3 14 14M17 3 3 17" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
            {bags.length === 0 && <li className="border-b border-[#1B2A7A] py-4 text-[17px]">No bags yet. Add what you are bringing.</li>}
          </ul>

          <div role="group" aria-label="Add a bag" className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map(([name, kilos]) => (
              <button
                key={name}
                type="button"
                onClick={() => update([...bags, { id: Math.max(0, ...bags.map((bag) => bag.id)) + 1, name, kilos }])}
                className={`min-h-11 cursor-pointer rounded-md border-2 border-[#1B2A7A] px-3 text-base font-semibold hover:bg-[#1B2A7A] hover:text-white active:translate-y-px ${FOCUS}`}
              >
                Add {name.toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
