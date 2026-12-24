// Loket Seat Map: fast-boat cabin plan that turns with its container. The bow points up when
// the container is narrow and left when it is wide. Sample data: pass your own passengers and taken seats.
import { useState, type CSSProperties, type KeyboardEvent } from "react";

export type LoketSeatMapProps = {
  passengers?: string[];
  taken?: string[];
  initialSeats?: string[];
  frontFee?: number;
  onConfirm?: (seats: string[]) => void;
};

type Seat = { id: string; row: number; col: number; spot: string };

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";

const ROWS = 9;
const FRONT_ROWS = 3;
const COLUMNS = { A: 1, B: 2, C: 4, D: 5, E: 6 }; // Column 3 is the aisle.
const NO_SEAT = ["1A", "1E", "5A", "5B", "9C", "9D", "9E"]; // Bow curve, stairs, snack bar.
const TAKEN = ["1C", "2A", "2B", "2D", "3E", "4A", "4B", "4D", "5E", "6A", "7C", "7D", "8A", "8E"];

const spotOf = (id: string) => (/[AE]|1D/.test(id) ? "window" : id.endsWith("D") ? "middle" : "aisle");

const SEATS: Seat[] = Array.from({ length: ROWS }, (_, i) => i + 1).flatMap((row) =>
  Object.entries(COLUMNS)
    .map(([letter, col]) => ({ id: row + letter, row, col, spot: spotOf(row + letter) }))
    .filter((seat) => !NO_SEAT.includes(seat.id)),
);

// One position for both orientations: turning the bow from up to left puts column A at the bottom.
const place = (row: number, col: number, span = 1) =>
  ({ "--r": row, "--c": col, "--n": span, "--h": 8 - col - span }) as CSSProperties;
const PLACED = "[grid-area:var(--r)/var(--c)/span_1/span_var(--n)] @2xl:[grid-area:var(--h)/var(--r)/span_var(--n)/span_1]";

const rupiah = (amount: number) => "Rp " + amount.toLocaleString("id-ID");

/** The tightest group of free seats, leaning towards rows without a fee. */
function findTogether(count: number, taken: string[]) {
  const free = SEATS.filter((seat) => !taken.includes(seat.id));
  const distance = (a: Seat, b: Seat) => Math.abs(a.row - b.row) * 1.5 + Math.abs(a.col - b.col);
  let best: Seat[] = [];
  let lowest = Infinity;
  for (const anchor of free) {
    const group = free.toSorted((a, b) => distance(anchor, a) - distance(anchor, b)).slice(0, count);
    const cost = group.reduce((sum, seat) => sum + distance(anchor, seat) + (seat.row <= FRONT_ROWS ? 0.5 : 0), 0);
    if (cost < lowest) [best, lowest] = [group, cost];
  }
  return best.toSorted((a, b) => a.row - b.row || a.col - b.col).map((seat) => seat.id);
}

/** Arrow keys follow what is on screen, so they stay correct in both orientations. */
function moveFocus(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key];
  if (!step) return;
  event.preventDefault();
  const centre = (el: Element) => {
    const box = el.getBoundingClientRect();
    return [box.x + box.width / 2, box.y + box.height / 2];
  };
  const [x, y] = centre(event.target as Element);
  let nearest: HTMLElement | undefined;
  let lowest = Infinity;
  for (const seat of event.currentTarget.querySelectorAll<HTMLElement>("button")) {
    const [sx, sy] = centre(seat);
    const along = (sx - x) * step[0] + (sy - y) * step[1];
    const across = Math.abs((sx - x) * step[1]) + Math.abs((sy - y) * step[0]);
    if (along > 4 && along + across * 3 < lowest) [nearest, lowest] = [seat, along + across * 3];
  }
  nearest?.focus();
}

export default function LoketSeatMap({
  passengers = ["Adult 1", "Adult 2", "Child 1"],
  taken = TAKEN,
  initialSeats = ["6C", "6D"],
  frontFee = 15000,
  onConfirm,
}: LoketSeatMapProps) {
  const [seats, setSeats] = useState<(string | null)[]>(() => passengers.map((_, i) => initialSeats[i] ?? null));
  const [active, setActive] = useState(() => Math.min(initialSeats.length, passengers.length - 1));
  const [tabStop, setTabStop] = useState("6E");
  const [held, setHeld] = useState(false);

  const missing = seats.filter((seat) => !seat).length;
  const chosen = seats.filter((seat) => seat !== null);
  const fee = chosen.filter((seat) => parseInt(seat) <= FRONT_ROWS).length * frontFee;

  const choose = (id: string) => {
    const owner = seats.indexOf(id);
    const next = seats.with(owner < 0 ? active : owner, owner < 0 ? id : null);
    setSeats(next);
    setHeld(false);
    const empty = next.indexOf(null);
    setActive(owner >= 0 ? owner : empty >= 0 ? empty : active);
  };

  return (
    <section className="@container bg-[#DDE3F5] text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-6 p-4 @md:p-6 @5xl:grid-cols-[minmax(0,1fr)_320px] @5xl:items-center @5xl:gap-10 @5xl:p-10">
        <div>
          <div className="mx-auto w-full max-w-[340px] rounded-[50%_50%_14px_14px/120px_120px_14px_14px] border-2 border-[#1B2A7A] bg-white px-3.5 pt-14 pb-5 @2xl:w-fit @2xl:max-w-none @2xl:rounded-[130px_14px_14px_130px/50%_14px_14px_50%] @2xl:py-5 @2xl:pr-6 @2xl:pl-20">
            <div
              role="group"
              aria-label="Cabin seats. Use the arrow keys to move between seats."
              onKeyDown={moveFocus}
              className="grid grid-cols-[repeat(2,minmax(0,1fr))_24px_repeat(3,minmax(0,1fr))] gap-1.5 @2xl:grid-cols-[repeat(9,44px)] @2xl:grid-rows-[repeat(3,44px)_24px_repeat(2,44px)]"
            >
              {Array.from({ length: ROWS }, (_, i) => (
                <span key={i} style={{ ...place(i + 1, 3), fontFamily: FIGURES }} className={`${PLACED} grid place-items-center text-base text-[#444F8E]`}>
                  {i + 1}
                </span>
              ))}
              {[["Stairs", 5, 1, 2], ["Snack bar", 9, 4, 3]].map(([name, row, col, span]) => (
                <span key={name} style={place(Number(row), Number(col), Number(span))} className={`${PLACED} grid place-items-center bg-[#DDE3F5] text-sm @2xl:[writing-mode:vertical-rl]`}>
                  {name}
                </span>
              ))}
              {SEATS.map((seat) => {
                const owner = seats.indexOf(seat.id);
                const isTaken = taken.includes(seat.id);
                const front = seat.row <= FRONT_ROWS;
                const state = isTaken ? "taken" : owner >= 0 ? "chosen for " + passengers[owner] : front ? "free, adds " + rupiah(frontFee) : "free";
                return (
                  <button
                    key={seat.id}
                    type="button"
                    tabIndex={seat.id === tabStop ? 0 : -1}
                    aria-disabled={isTaken}
                    aria-pressed={owner >= 0}
                    aria-label={`Seat ${seat.id}, ${seat.spot}, ${state}`}
                    onFocus={() => setTabStop(seat.id)}
                    onClick={() => !isTaken && choose(seat.id)}
                    style={{ ...place(seat.row, seat.col), fontFamily: FIGURES }}
                    className={`${PLACED} h-11 rounded-md border-2 border-b-[6px] text-lg leading-none transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A] @2xl:border-r-[6px] @2xl:border-b-2 ${
                      isTaken
                        ? "cursor-not-allowed border-[#A9B4DE] bg-[linear-gradient(to_top_right,transparent_47%,#A9B4DE_47%,#A9B4DE_53%,transparent_53%)] text-transparent"
                        : owner >= 0
                          ? "cursor-pointer border-[#1B2A7A] bg-[#FFE27A] text-2xl font-extrabold"
                          : `cursor-pointer border-[#1B2A7A] text-[#444F8E] hover:bg-[#FFE27A] hover:text-[#1B2A7A] ${front ? "bg-[#F9C3D0]" : "bg-white"}`
                    }`}
                  >
                    {owner >= 0 ? owner + 1 : seat.id.slice(-1)}
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="mx-auto mt-4 flex w-fit flex-wrap justify-center gap-x-5 gap-y-2 text-[15px]">
            {[
              ["bg-white", "Free"],
              ["bg-[#F9C3D0]", "Front rows, " + rupiah(frontFee)],
              ["bg-[#FFE27A]", "Yours"],
              ["border-[#A9B4DE] bg-[linear-gradient(to_top_right,transparent_44%,#A9B4DE_44%,#A9B4DE_56%,transparent_56%)]", "Taken"],
            ].map(([look, label]) => (
              <li key={label} className="flex items-center gap-2">
                <span className={`size-5 rounded border-2 border-[#1B2A7A] ${look}`} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-5">
          <h2 className="text-2xl leading-tight font-bold">Who sits where?</h2>
          <ul className="mt-4 border-t-2 border-[#1B2A7A]">
            {passengers.map((name, i) => (
              <li key={name} className="border-b border-[#1B2A7A]">
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={`flex min-h-14 w-full cursor-pointer items-center gap-3 px-2 text-left focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#1B2A7A] ${active === i ? "bg-[#DDE3F5]" : "hover:bg-[#DDE3F5]/50"}`}
                >
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#1B2A7A] text-sm font-bold ${seats[i] ? "bg-[#FFE27A]" : "bg-white"}`}>{i + 1}</span>
                  <span className="flex-1 text-[17px] font-semibold">{name}</span>
                  {seats[i] ? (
                    <span className="flex items-baseline gap-2 text-[15px] text-[#444F8E]">
                      {spotOf(seats[i])}
                      <span style={{ fontFamily: FIGURES }} className="text-3xl leading-none font-extrabold text-[#1B2A7A]">{seats[i]}</span>
                    </span>
                  ) : (
                    <span className="text-[15px] text-[#444F8E]">{active === i ? "Pick a seat" : "No seat yet"}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setSeats(findTogether(passengers.length, taken));
              setHeld(false);
            }}
            className="mt-3 min-h-11 cursor-pointer text-[17px] font-semibold underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]"
          >
            Find {passengers.length} seats together
          </button>
          <p className="mt-3 flex justify-between text-[17px]">
            Seat fees <strong className="tabular-nums">{fee ? rupiah(fee) : "None"}</strong>
          </p>
          <button
            type="button"
            disabled={missing > 0}
            onClick={() => {
              setHeld(true);
              onConfirm?.(chosen);
            }}
            className="mt-3 min-h-12 w-full cursor-pointer rounded-md bg-[#1B2A7A] px-4 text-[17px] font-bold text-white hover:bg-[#101A52] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A] active:translate-y-px disabled:cursor-not-allowed disabled:bg-[#DDE3F5] disabled:text-[#444F8E]"
          >
            {missing ? `Pick ${missing} more ${missing === 1 ? "seat" : "seats"}` : `Hold ${chosen.join(", ")}`}
          </button>
          <p role="status" className="mt-2 min-h-6 text-[15px]">
            {held && `Held for you: ${chosen.join(", ")}. Pick another seat to change it.`}
          </p>
        </div>
      </div>
    </section>
  );
}
