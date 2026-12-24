// Loket Passengers: a counter that draws who is travelling. Infants sit in an adult's arms, and when
// a rule stops you the reason appears in words. Sample fares.
import { useState } from "react";

type Kind = "adult" | "child" | "infant" | "motorbike";
export type LoketParty = Record<Kind, number>;
export type LoketPassengersProps = {
  initial?: LoketParty;
  fares?: LoketParty;
  max?: number;
  onChange?: (party: LoketParty, total: number) => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";

const KINDS: { kind: Kind; name: string; hint: string }[] = [
  { kind: "adult", name: "Adult", hint: "12 and over" },
  { kind: "child", name: "Child", hint: "3 to 11" },
  { kind: "infant", name: "Infant", hint: "Under 3, on a lap" },
  { kind: "motorbike", name: "Motorbike", hint: "Rides below deck" },
];
const WIDTH = { adult: 58, child: 44, motorbike: 122 };

const rupiah = (amount: number) => "Rp " + amount.toLocaleString("id-ID");
const plural = (count: number, name: string) => `${count} ${name}${count === 1 ? "" : name === "child" ? "ren" : "s"}`;

/** Why this step is not possible, or null when it is. */
function blocked(party: LoketParty, kind: Kind, step: number, max: number) {
  if (step < 0) {
    if (party[kind] === 0) return "";
    if (kind !== "adult") return null;
    if (party.adult === 1) return "At least one adult has to travel.";
    if (party.infant === party.adult) return "Every infant needs an adult's lap. Remove an infant first.";
    if (party.motorbike === party.adult) return "Every motorbike needs an adult rider. Remove a motorbike first.";
    return null;
  }
  if (kind === "motorbike") return party.motorbike === party.adult ? "One motorbike per adult. Add an adult first." : null;
  if (party.adult + party.child + party.infant >= max) return `One booking holds ${max} people. Start a second booking for the rest.`;
  return kind === "infant" && party.infant === party.adult ? "One infant per adult. Add an adult first." : null;
}

const PERSON = "M17 27H31A11 11 0 0 1 42 38V70A4 4 0 0 1 34 70V42H33V115.500A4.250 4.250 0 0 1 24.500 115.500V76H23.500V115.500A4.250 4.250 0 0 1 15 115.500V42H14V70A4 4 0 0 1 6 70V38A11 11 0 0 1 17 27Z";

function Figure({ kind, carrying }: { kind: "adult" | "child" | "motorbike"; carrying?: boolean }) {
  if (kind === "motorbike")
    return (
      <>
        <g className="fill-none stroke-[#1B2A7A] [stroke-width:6]">
          <circle cx="20" cy="106" r="11" />
          <circle cx="96" cy="106" r="11" />
        </g>
        <path d="M4 92C4 78 14 70 28 70H58C61 70 62 72 62 75V90H72L83 58 76 55V49H91L95 60 103 88C96 87 88 88 82 94L78 104H38C37 95 29 88 20 88 14 88 9 90 6 95Z" className="fill-[#1B2A7A]" />
        <path d="M24 64H56" className="stroke-[#1B2A7A] [stroke-width:7]" strokeLinecap="round" />
      </>
    );
  return (
    <g transform={kind === "child" ? "translate(0 43.200) scale(.64)" : undefined}>
      <circle cx="24" cy="12" r="11" className="fill-[#1B2A7A]" />
      <path d={PERSON} className="fill-[#1B2A7A]" />
      {carrying && (
        <g className="fill-white stroke-[#1B2A7A] transition-opacity duration-300 [stroke-width:3.5] motion-reduce:transition-none starting:opacity-0">
          <rect x="9" y="43" width="33" height="18" rx="9" />
          <circle cx="12" cy="45" r="8" />
        </g>
      )}
    </g>
  );
}

export default function LoketPassengers({
  initial = { adult: 2, child: 1, infant: 1, motorbike: 1 },
  fares = { adult: 85000, child: 60000, infant: 10000, motorbike: 45000 },
  max = 8,
  onChange,
}: LoketPassengersProps) {
  const [party, setParty] = useState(initial);
  const [reason, setReason] = useState("");

  const total = KINDS.reduce((sum, { kind }) => sum + party[kind] * fares[kind], 0);
  const crew = (["adult", "child", "motorbike"] as const).flatMap((kind) => Array.from({ length: party[kind] }, (_, i) => ({ kind, i })));
  const positions = crew.map((_, n) => crew.slice(0, n).reduce((sum, { kind }) => sum + WIDTH[kind], 0));
  const length = crew.reduce((sum, { kind }) => sum + WIDTH[kind], 0);
  const parts = KINDS.filter(({ kind }) => party[kind]).map(({ kind }) => plural(party[kind], kind));
  const summary = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];

  const change = (kind: Kind, step: number) => {
    const why = blocked(party, kind, step, max);
    setReason(why ?? "");
    if (why !== null) return;
    const next = { ...party, [kind]: party[kind] + step };
    setParty(next);
    onChange?.(next, KINDS.reduce((sum, item) => sum + next[item.kind] * fares[item.kind], 0));
  };

  return (
    <section className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[1040px] border-2 border-[#1B2A7A] bg-white">
        <div className="border-b-4 border-[#1B2A7A] bg-[#F9C3D0] px-5 pt-5 @3xl:px-7 @3xl:pt-7">
          <h2 className="text-2xl leading-tight font-bold @3xl:text-3xl">Who is coming?</h2>
          {/* The picture zooms out as the party grows, so everyone stays in frame. */}
          <div className="-mr-5 mt-5 flex items-end gap-6 @3xl:-mr-7">
            <svg viewBox={`0 0 ${Math.max(length, 330)} 122`} preserveAspectRatio="xMinYMax meet" role="img" aria-label={summary} className="block h-[118px] min-w-0 flex-1 @3xl:h-[200px]">
              {crew.map(({ kind, i }, n) => (
                <g key={kind + i} style={{ transform: `translateX(${positions[n]}px)` }} className="transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none starting:opacity-0">
                  <Figure kind={kind} carrying={kind === "adult" && i < party.infant} />
                </g>
              ))}
            </svg>
            <svg viewBox="0 0 170 128" className="hidden h-[124px] shrink-0 @xl:block @3xl:h-[210px]" aria-hidden="true">
              <path d="M58 128V44L76 26H172V128Z" className="fill-white stroke-[#1B2A7A] [stroke-width:4]" strokeLinejoin="round" />
              <path d="M96 26V6H172V26" className="fill-white stroke-[#1B2A7A] [stroke-width:4]" strokeLinejoin="round" />
              <path d="M106 12H122V20H106ZM130 12H146V20H130ZM154 12H172V20H154ZM76 128V60A6 6 0 0 1 82 54H172V128Z" className="fill-[#1B2A7A]" />
              <path d="M76 124 6 127" className="stroke-[#1B2A7A] [stroke-width:5]" strokeLinecap="round" />
              <path d="M76 60 30 122" className="stroke-[#1B2A7A] [stroke-width:2]" />
            </svg>
          </div>
        </div>

        <ul className="grid grid-cols-1 @3xl:grid-cols-4">
          {KINDS.map(({ kind, name, hint }) => (
            <li key={kind} className="flex items-center gap-3 border-b-2 border-[#1B2A7A] px-4 py-3 @xs:px-5 @3xl:block @3xl:border-r-2 @3xl:p-5 @3xl:last:border-r-0">
              <div className="flex-1">
                <h3 className="text-xl leading-tight font-bold">{name}</h3>
                <p className="text-[15px] leading-snug text-[#444F8E]">{hint}</p>
                <p className="text-[15px] tabular-nums @3xl:mt-1">{rupiah(fares[kind])}</p>
              </div>
              <div role="group" aria-label={name} className="flex items-center @3xl:mt-4 @3xl:justify-between">
                {[-1, 1].map((step) => {
                  const off = blocked(party, kind, step, max) !== null;
                  return (
                    <button
                      key={step}
                      type="button"
                      aria-label={`${step < 0 ? "Remove" : "Add"} one ${kind}`}
                      aria-disabled={off}
                      onClick={() => change(kind, step)}
                      className={`grid size-11 place-items-center @xs:size-12 rounded-md border-2 text-2xl leading-none font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A] ${step > 0 ? "order-1" : ""} ${
                        off ? "cursor-not-allowed border-[#A9B4DE] text-[#A9B4DE]" : "cursor-pointer border-[#1B2A7A] hover:bg-[#1B2A7A] hover:text-white active:translate-y-px"
                      }`}
                    >
                      {step < 0 ? "−" : "+"}
                    </button>
                  );
                })}
                <output style={{ fontFamily: FIGURES }} className="w-10 text-center text-5xl @xs:w-12 leading-none font-extrabold tabular-nums @3xl:text-6xl">{party[kind]}</output>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-x-8 gap-y-2 px-5 py-4 @3xl:grid-cols-[1fr_auto] @3xl:items-center @3xl:px-7 @3xl:py-5">
          <div>
            <p className="text-lg leading-snug font-semibold">{summary}</p>
            <p role="status" className="text-[17px] leading-snug text-[#C4261D]">{reason}</p>
          </div>
          <p style={{ fontFamily: FIGURES }} className="text-5xl leading-none font-extrabold @3xl:text-6xl">{rupiah(total)}</p>
        </div>
      </div>
    </section>
  );
}
