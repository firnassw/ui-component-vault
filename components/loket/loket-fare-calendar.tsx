// Loket Fare Calendar: pick a sailing out and back with the fare printed on every day.
// Shows one month in a narrow container and two in a wide one. Sample fares: pass your own fareFor.
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type LoketFareCalendarProps = {
  today?: Date;
  fareFor?: (date: Date) => number | null;
  onChange?: (leave: Date, back: Date | null) => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const FOCUS = "focus-visible:relative focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#1B2A7A]";

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const monthOf = (date: Date, shift = 0) => new Date(date.getFullYear(), date.getMonth() + shift, 1);
const nightsBetween = (a: Date, b: Date) => Math.round((+b - +a) / 86_400_000);
const rupiah = (amount: number) => "Rp " + amount.toLocaleString("id-ID");
const label = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-GB", options);
const LONG = { weekday: "long", day: "numeric", month: "long" } as const;

/** Sample fares: no boat on Tuesdays, dearer on Fridays and Sundays. */
function sampleFare(date: Date) {
  const weekday = date.getDay();
  if (weekday === 2) return null;
  return 68000 + (weekday === 5 || weekday === 0 ? 24000 : 0) + ((date.getDate() * 7 + date.getMonth() * 5) % 5) * 4000;
}

export default function LoketFareCalendar({ today: now, fareFor = sampleFare, onChange }: LoketFareCalendarProps) {
  const [today] = useState(() => addDays(now ?? new Date(), 0));
  const firstBoat = (from: Date) => {
    for (let i = 0; i < 60; i++) if (fareFor(addDays(from, i)) !== null) return addDays(from, i);
    return from;
  };
  // Opens on a sample trip. Start with null dates to begin empty.
  const [leave, setLeave] = useState(() => firstBoat(addDays(today, 6)));
  const [back, setBack] = useState<Date | null>(() => firstBoat(addDays(today, 11)));
  const [editing, setEditing] = useState<"leave" | "back">("leave");
  const [view, setView] = useState(() => monthOf(leave));
  const [cursor, setCursor] = useState(() => +leave);
  const [hover, setHover] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const focusAfterRender = useRef(false);

  const dayButton = (day: number) => root.current?.querySelector<HTMLButtonElement>(`[data-day="${day}"]`);

  useEffect(() => {
    if (!focusAfterRender.current) return;
    focusAfterRender.current = false;
    dayButton(cursor)?.focus();
  }, [cursor, view]);

  const save = (nextLeave: Date, nextBack: Date | null) => {
    setLeave(nextLeave);
    setBack(nextBack);
    onChange?.(nextLeave, nextBack);
  };

  const pick = (day: Date) => {
    if (day < today || fareFor(day) === null) return;
    if (editing === "back" && day > leave) return save(leave, day);
    save(day, back && back > day ? back : null);
    setEditing("back");
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const from = new Date(cursor);
    const weekday = (from.getDay() + 6) % 7;
    const to = {
      ArrowLeft: addDays(from, -1),
      ArrowRight: addDays(from, 1),
      ArrowUp: addDays(from, -7),
      ArrowDown: addDays(from, 7),
      Home: addDays(from, -weekday),
      End: addDays(from, 6 - weekday),
      PageUp: addDays(from, -28),
      PageDown: addDays(from, 28),
    }[event.key];
    if (!to) return;
    event.preventDefault();
    const target = to < today ? today : to;
    if (!dayButton(+target)?.offsetParent) setView(monthOf(target));
    focusAfterRender.current = true;
    setCursor(+target);
  };

  const fare = (fareFor(leave) ?? 0) + (back ? (fareFor(back) ?? 0) : 0);
  const cheaper = Array.from({ length: 7 }, (_, i) => addDays(leave, i - 3))
    .filter((day) => day >= today && (!back || day < back) && fareFor(day) !== null)
    .toSorted((a, b) => fareFor(a)! - fareFor(b)!)[0];
  const saving = cheaper ? fareFor(leave)! - fareFor(cheaper)! : 0;
  const rangeEnd = editing === "back" && hover !== null && hover > +leave ? hover : back ? +back : +leave;

  const month = (first: Date, second: boolean) => {
    const blanks = (first.getDay() + 6) % 7;
    const length = addDays(monthOf(first, 1), -1).getDate();
    const days = Array.from({ length }, (_, i) => addDays(first, i));
    const open = days.filter((day) => day >= today).map(fareFor).filter((amount) => amount !== null);
    const lowest = Math.min(...open);
    const cells = [...Array<null>(blanks).fill(null), ...days];
    return (
      <table className={`w-full table-fixed border-collapse ${second ? "hidden @3xl:table" : ""}`}>
        <caption className="pb-3 text-center text-xl font-bold">{label(first, { month: "long", year: "numeric" })}</caption>
        <thead>
          <tr>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => (
              <th key={name} scope="col" className="border-b-2 border-[#1B2A7A] pb-1.5 text-[15px] font-semibold text-[#444F8E]">{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) => (
            <tr key={week}>
              {Array.from({ length: 7 }, (_, i) => cells[week * 7 + i]).map((day, i) => {
                if (!day) return <td key={i} />;
                const amount = fareFor(day);
                const past = day < today;
                const isLeave = +day === +leave;
                const isBack = back !== null && +day === +back;
                const between = +day > +leave && +day < rangeEnd;
                const closed = past || amount === null;
                const state = past ? "past" : amount === null ? "no boat" : rupiah(amount);
                return (
                  <td key={i} className="p-0 pt-0.5">
                    <button
                      type="button"
                      data-day={+day}
                      tabIndex={+day === cursor ? 0 : -1}
                      aria-disabled={closed}
                      aria-pressed={isLeave || isBack}
                      aria-label={`${label(day, LONG)}, ${state}${isLeave ? ", leaving" : isBack ? ", returning" : ""}`}
                      onFocus={() => setCursor(+day)}
                      onClick={() => pick(day)}
                      onPointerEnter={() => setHover(+day)}
                      style={{ fontFamily: FIGURES }}
                      className={`flex h-14 w-full flex-col items-center justify-center gap-1 leading-none ${FOCUS} ${
                        isLeave ? "cursor-pointer bg-[#FFE27A]" : isBack ? "cursor-pointer bg-[#F9C3D0]" : between ? "bg-[#DDE3F5]" : ""
                      } ${closed ? "cursor-not-allowed text-[#444F8E]" : "cursor-pointer hover:shadow-[inset_0_0_0_2px_#1B2A7A]"}`}
                    >
                      <span className={`text-[26px] ${closed ? "font-normal" : "font-bold"}`}>{day.getDate()}</span>
                      {!past && (
                        <span className={`text-base leading-none ${amount === lowest && !isLeave && !isBack ? "font-bold underline decoration-2 underline-offset-2" : ""}`}>
                          {isLeave ? "leave" : isBack ? "return" : amount === null ? "no boat" : amount / 1000}
                        </span>
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <section ref={root} className="@container text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[960px] border-2 border-[#1B2A7A] bg-white">
        <div className="grid grid-cols-2 border-b-2 border-[#1B2A7A]">
          {(["leave", "back"] as const).map((leg) => {
            const date = leg === "leave" ? leave : back;
            return (
              <button
                key={leg}
                type="button"
                aria-pressed={editing === leg}
                onClick={() => setEditing(leg)}
                className={`cursor-pointer px-3 pt-2 pb-3 text-left last:border-l-2 last:border-[#1B2A7A] @md:px-5 ${FOCUS} ${
                  leg === "leave" ? "bg-[#FFE27A]" : date ? "bg-[#F9C3D0]" : "bg-white"
                } ${editing === leg ? "shadow-[inset_0_-6px_0_#1B2A7A]" : "hover:shadow-[inset_0_-3px_0_#1B2A7A]"}`}
              >
                <span className="block text-[15px]">{leg === "leave" ? "Leave" : "Return"}</span>
                <span style={{ fontFamily: FIGURES }} className="block text-[clamp(26px,10cqw,48px)] leading-none font-extrabold">
                  {date ? label(date, { weekday: "short", day: "numeric", month: "short" }).replace(",", "") : "One way"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative px-1 pt-5 @md:px-5" onKeyDown={onKeyDown} onPointerLeave={() => setHover(null)}>
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? "Earlier month" : "Later month"}
              disabled={step < 0 && view <= monthOf(today)}
              onKeyDown={(event) => event.stopPropagation()}
              onClick={() => {
                const next = monthOf(view, step);
                setView(next);
                setCursor(Math.max(+next, +today));
              }}
              className={`absolute top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-md hover:bg-[#DDE3F5] disabled:cursor-not-allowed disabled:text-[#A9B4DE] disabled:hover:bg-transparent ${FOCUS} focus-visible:absolute ${step < 0 ? "left-1 @md:left-5" : "right-1 @md:right-5"}`}
            >
              <svg viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-[2.5]" aria-hidden="true">
                <path d={step < 0 ? "M13 3 6 10l7 7" : "m7 3 7 7-7 7"} />
              </svg>
            </button>
          ))}
          <div className="grid gap-10 @3xl:grid-cols-2">
            {month(view, false)}
            {month(monthOf(view, 1), true)}
          </div>
          <p className="mt-3 px-2 text-[15px] text-[#444F8E] @md:px-0">Fares in thousands of rupiah, per adult. The underlined fare is the lowest that month.</p>
        </div>

        <div className="mt-4 grid gap-x-8 gap-y-3 border-t-2 border-[#1B2A7A] px-3 pt-4 pb-5 @md:px-5 @2xl:grid-cols-[1fr_auto] @2xl:items-end">
          <div className="text-[17px] leading-snug" aria-live="polite">
            <p>{back ? `Two crossings, ${nightsBetween(leave, back)} nights apart` : "One crossing"}</p>
            {saving > 0 && (
              <p className="mt-1">
                Leaving {label(cheaper, { weekday: "long", day: "numeric", month: "long" })} saves {rupiah(saving)}.{" "}
                <button type="button" onClick={() => save(cheaper, back)} className={`min-h-11 cursor-pointer font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>
                  Move it
                </button>
              </p>
            )}
            {back && (
              <button type="button" onClick={() => save(leave, null)} className={`min-h-11 cursor-pointer font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>
                Make it one way
              </button>
            )}
          </div>
          <p className="@2xl:text-right">
            <span className="block text-[15px]">Total per adult</span>
            <span style={{ fontFamily: FIGURES }} className="text-6xl leading-none font-extrabold">{rupiah(fare)}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
