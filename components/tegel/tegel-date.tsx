// Tegel Date: a date range field you can write in plain words, English or Indonesian, or drag on a calendar.
// Both stay in step: the words move the calendar, and the calendar writes the words.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type DateRange = { from: Date; to: Date; openDays: number };
export type TegelDateProps = {
  label?: string;
  defaultText?: string;
  /** A reason why a date cannot start or end the range, or null when it can. */
  closed?: (date: Date) => string | null;
  onChange?: (range: DateRange) => void;
};
type Range = [number, number];

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#10241D]";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_WORDS: Record<string, number> = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, mei: 4, jun: 5, jul: 6, aug: 7, agu: 7, sep: 8, oct: 9, okt: 9, nov: 10, dec: 11, des: 11 };
const DAY_WORDS: Record<string, number> = { mon: 0, sen: 0, tue: 1, sel: 1, wed: 2, rab: 2, thu: 3, kam: 3, fri: 4, jum: 4, sat: 5, sab: 5, sun: 6, min: 6 };

// Days are whole numbers counted from 1970, so clocks and time zones cannot shift them.
const toDay = (year: number, month: number, date: number) => Math.round(Date.UTC(year, month, date) / 864e5);
const parts = (day: number) => {
  const date = new Date(day * 864e5);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth(), date: date.getUTCDate(), weekday: (day + 3) % 7 };
};
const toDate = (day: number) => {
  const { year, month, date } = parts(day);
  return new Date(year, month, date);
};
const short = (day: number) => {
  const { month, date, weekday } = parts(day);
  return `${DAYS[weekday]} ${date} ${MONTHS[month].slice(0, 3)}`;
};

function readDay(text: string, today: number): number | null {
  const now = parts(today);
  if (/^(today|hari ini|now)$/.test(text)) return today;
  if (/^(tomorrow|besok)$/.test(text)) return today + 1;
  if (/^(the day after tomorrow|day after tomorrow|lusa)$/.test(text)) return today + 2;
  let hit = /^(?:in )?(\d+|a|an|one|satu|se)\s?(day|hari|week|minggu|month|bulan)s?(?: lagi| from now| later)?$/.exec(text);
  if (hit) {
    const count = Number(hit[1]) || 1;
    if (/month|bulan/.test(hit[2])) return toDay(now.year, now.month + count, now.date);
    return today + count * (/week|minggu/.test(hit[2]) ? 7 : 1);
  }
  hit = /^(?:(next|this) )?([a-z]{3,})(?: (depan|ini))?$/.exec(text);
  if (hit && DAY_WORDS[hit[2].slice(0, 3)] !== undefined) {
    const target = DAY_WORDS[hit[2].slice(0, 3)];
    const monday = today - now.weekday;
    if (hit[1] === "next" || hit[3] === "depan") return monday + 7 + target;
    return today + ((target - now.weekday + 7) % 7 || 7);
  }
  let date = 0;
  let month: number | undefined;
  let year = "";
  if ((hit = /^(\d{1,2})[/.](\d{1,2})(?:[/.](\d{4}))?$/.exec(text))) [date, month, year] = [+hit[1], +hit[2] - 1, hit[3]];
  else if ((hit = /^(\d{1,2}) ?([a-z]{3,})(?:,? (\d{4}))?$/.exec(text))) [date, month, year] = [+hit[1], MONTH_WORDS[hit[2].slice(0, 3)], hit[3]];
  else if ((hit = /^([a-z]{3,}) (\d{1,2})(?:,? (\d{4}))?$/.exec(text))) [date, month, year] = [+hit[2], MONTH_WORDS[hit[1].slice(0, 3)], hit[3]];
  if (month === undefined || month > 11 || date < 1 || date > 31) return null;
  let day = toDay(+year || now.year, month, date);
  // Without a year, a date that has already passed means next year.
  if (!year && day < today) day = toDay(now.year + 1, month, date);
  return parts(day).date === date ? day : null;
}

/** Turns words into a first and last day, or null when they do not make sense yet. */
function readRange(raw: string, today: number): Range | null {
  const text = raw.trim().toLowerCase().replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ");
  if (!text) return null;
  const monday = today - parts(today).weekday;
  if (/^(next week|minggu depan)$/.test(text)) return [monday + 7, monday + 12];
  const length = /^(.+?) (?:for|selama) (\d+|a|one|satu) ?(day|hari|week|minggu)s?$/.exec(text);
  if (length) {
    const start = readRange(length[1], today)?.[0];
    const count = (Number(length[2]) || 1) * (/week|minggu/.test(length[3]) ? 7 : 1);
    return start === undefined ? null : [start, start + count - 1];
  }
  const inside = /^(\d{1,2}) ?(?:-|to|until|sampai) ?(\d{1,2}) ([a-z]{3,}(?: \d{4})?)$/.exec(text);
  const both = inside ? [`${inside[1]} ${inside[3]}`, `${inside[2]} ${inside[3]}`] : text.split(/ ?- ?| to | until | till | sampai | s\/d /);
  const from = readDay(both[0].replace(/^(from|dari) /, ""), today);
  if (from === null || both.length > 2) return null;
  const to = both.length === 2 ? readDay(both[1], both[1] && /[a-z]/.test(both[1]) ? from : today) : from;
  return to === null || to < from ? null : [from, to];
}

export default function TegelDate({
  label = "When can we lay the floor?",
  defaultText = "next week",
  closed = (date) => (date.getDay() === 0 ? "The tile setters rest on Sundays" : null),
  onChange,
}: TegelDateProps) {
  const [today] = useState(() => {
    const now = new Date();
    return toDay(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [text, setText] = useState(defaultText);
  const [range, setRange] = useState<Range>(() => readRange(defaultText, today) ?? [today + 1, today + 1]);
  const [view, setView] = useState(() => {
    const { year, month } = parts((readRange(defaultText, today) ?? [today + 1])[0]);
    return year * 12 + month;
  });
  const [note, setNote] = useState("");
  /** The first day of a range that still needs its last day. */
  const [anchor, setAnchor] = useState<number | null>(null);
  const [cursor, setCursor] = useState(range[0]);
  const dragging = useRef(false);
  const moved = useRef(false);
  const calendar = useRef<HTMLDivElement>(null);
  const id = useId();

  const reason = (day: number) => (day < today ? "That day has passed" : closed(toDate(day)));
  const read = readRange(text, today);
  const openDays = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i).filter((day) => !reason(day)).length;
  const show = (day: number) => {
    const { year, month } = parts(day);
    const index = year * 12 + month;
    setView((now) => (index < now ? index : index > now + 1 ? index - 1 : now));
  };
  const commit = ([a, b]: Range, words?: string) => {
    const next: Range = a <= b ? [a, b] : [b, a];
    setRange(next);
    setText(words ?? (next[0] === next[1] ? short(next[0]).slice(4) : `${short(next[0]).slice(4)} to ${short(next[1]).slice(4)}`));
    onChange?.({ from: toDate(next[0]), to: toDate(next[1]), openDays: openDays(...next) });
  };
  const type = (words: string) => {
    setText(words);
    setAnchor(null);
    const next = readRange(words, today);
    if (!next) return setNote("");
    const problem = reason(next[0]) ?? reason(next[1]);
    setNote(problem ? `${problem}. Pick another day.` : "");
    show(next[0]);
    setCursor(next[0]);
    if (!problem) commit(next, words);
  };
  const choose = (day: number) => {
    const problem = reason(day);
    setCursor(day);
    if (problem) return setNote(problem);
    setNote("");
    if (anchor === null) {
      setAnchor(day);
      setRange([day, day]);
    } else {
      setAnchor(null);
      commit([anchor, day]);
    }
  };
  const dayUnder = (event: PointerEvent) => {
    const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-day]");
    return cell ? +cell.dataset.day! : null;
  };
  const stretch = (day: number | null) => {
    if (anchor !== null && day !== null && day >= today) setRange(day < anchor ? [day, anchor] : [anchor, day]);
  };
  const keys = (event: KeyboardEvent) => {
    const { year, month, date, weekday } = parts(cursor);
    const step = (months: number) => Math.min(toDay(year, month + months, date), toDay(year, month + months + 1, 0));
    const next = {
      ArrowLeft: cursor - 1,
      ArrowRight: cursor + 1,
      ArrowUp: cursor - 7,
      ArrowDown: cursor + 7,
      Home: cursor - weekday,
      End: cursor - weekday + 6,
      PageUp: step(-1),
      PageDown: step(1),
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const day = Math.max(today, next);
    setCursor(day);
    show(day);
    stretch(day);
    requestAnimationFrame(() => calendar.current?.querySelector<HTMLElement>(`[data-day="${day}"]`)?.focus());
  };
  useEffect(() => {
    const end = () => (dragging.current = false);
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
    return () => {
      removeEventListener("pointerup", end);
      removeEventListener("pointercancel", end);
    };
  }, []);

  const count = openDays(...range);
  const months = [view, view + 1];

  return (
    <section style={TYPE} className="@container w-full bg-[#D5E6B8] text-[#10241D]">
      <div className="p-5 @2xl:p-8">
        <label htmlFor={id} className="block text-[20px] leading-6 font-semibold">
          {label}
        </label>
        <input
          id={id}
          value={text}
          autoComplete="off"
          spellCheck={false}
          aria-describedby={`${id}-said ${id}-try`}
          aria-invalid={note !== "" || undefined}
          onChange={(event) => type(event.target.value)}
          className={`mt-3 h-16 w-full bg-white px-4 text-[24px] font-semibold ${FOCUS}`}
        />
        <p id={`${id}-try`} className="mt-2 flex flex-wrap items-center gap-x-4 text-[17px] leading-6">
          Try
          {["jumat depan", "12-18 jan", "in 3 weeks for 4 days"].map((words) => (
            <button key={words} type="button" onClick={() => type(words)} className={`min-h-11 font-semibold underline decoration-2 underline-offset-4 hover:text-[#14523F] ${FOCUS}`}>
              {words}
            </button>
          ))}
        </p>
        <div id={`${id}-said`} aria-live="polite" className="mt-2 min-h-[86px]">
          <p className="text-[clamp(26px,5.6cqw,42px)] leading-[1.1] font-bold tracking-[-0.015em]">
            {range[0] === range[1] ? short(range[0]) : `${short(range[0])} to ${short(range[1])}`}
          </p>
          <p className={`mt-1.5 text-[18px] leading-6 ${note ? "font-semibold text-[#B3202C]" : ""}`}>
            {note || (anchor !== null ? "Now the last day" : !read && text ? "Not a date yet. The last one is kept." : `${count} working ${count === 1 ? "day" : "days"}`)}
          </p>
        </div>

        <div
          ref={calendar}
          onKeyDown={keys}
          onPointerDown={(event) => {
            const day = dayUnder(event);
            if (day === null || event.button) return;
            dragging.current = true;
            moved.current = false;
            choose(day);
          }}
          onPointerMove={(event) => {
            const day = dayUnder(event);
            if (event.pointerType === "touch" && !dragging.current) return;
            if (dragging.current && day !== null && day !== anchor) moved.current = true;
            stretch(day);
          }}
          onPointerUp={(event) => {
            const day = dayUnder(event);
            if (dragging.current && moved.current && day !== null && anchor !== null && day !== anchor) choose(day);
            dragging.current = false;
          }}
          className="mt-3 grid touch-pan-y gap-x-6 select-none @2xl:grid-cols-2"
        >
          {months.map((index, column) => {
            const [year, month] = [Math.floor(index / 12), index % 12];
            const first = toDay(year, month, 1);
            const size = toDay(year, month + 1, 1) - first;
            return (
              <div key={index} role="group" aria-label={`${MONTHS[month]} ${year}`} className={column ? "hidden @2xl:block" : ""}>
                <div className="flex h-12 items-center justify-between">
                  <h3 className="text-[20px] font-semibold">
                    {MONTHS[month]} {year}
                  </h3>
                  <span className="flex gap-0.5">
                    {[-1, 1].map((step) => (
                      <button
                        key={step}
                        type="button"
                        aria-label={step < 0 ? "Earlier month" : "Later month"}
                        disabled={step < 0 && toDay(year, month, 1) <= today}
                        onClick={() => setView(view + step)}
                        className={`grid size-11 place-items-center hover:bg-white disabled:opacity-30 ${step < 0 && column ? "invisible" : ""} ${step > 0 && !column ? "@2xl:invisible" : ""} ${FOCUS}`}
                      >
                        <svg viewBox="0 0 12 12" className="size-4" aria-hidden="true">
                          <path d={step < 0 ? "M8 1L3 6L8 11" : "M4 1L9 6L4 11"} stroke="currentColor" strokeWidth="2.2" fill="none" />
                        </svg>
                      </button>
                    ))}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-0.5">
                  {DAYS.map((name) => (
                    <span key={name} aria-hidden="true" className="pb-1 text-center text-[14px] leading-5">
                      {name}
                    </span>
                  ))}
                  {Array.from({ length: size }, (_, i) => {
                    const day = first + i;
                    const problem = reason(day);
                    const end = day === range[0] || day === range[1];
                    const within = day > range[0] && day < range[1];
                    return (
                      <button
                        key={day}
                        type="button"
                        data-day={day}
                        tabIndex={day === cursor ? 0 : -1}
                        aria-pressed={end || within}
                        aria-disabled={problem ? true : undefined}
                        aria-label={`${short(day)} ${year}${problem ? `, ${problem}` : ""}`}
                        onClick={(event) => event.detail === 0 && choose(day)}
                        style={i === 0 ? { gridColumnStart: parts(day).weekday + 1 } : undefined}
                        className={`relative h-11 text-[18px] leading-none tabular-nums ${FOCUS} focus-visible:z-10 ${
                          end ? "bg-[#14523F] font-bold text-white" : within ? (problem ? "bg-[#F9CDD7] text-[#10241D]/65" : "bg-[#F4A3B5] font-semibold") : problem ? "cursor-not-allowed text-[#10241D]/60" : "bg-white hover:bg-[#F4A3B5]"
                        } ${problem && day >= today ? "line-through" : ""}`}
                      >
                        {i + 1}
                        {day === today && <i className="absolute inset-x-3 bottom-1 h-[3px] bg-current" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
