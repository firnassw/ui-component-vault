// Tegel Pagination: page through thousands of items by clicking, typing a number, or dragging the ruler. Move the
// pointer away from the ruler while dragging and every step gets finer, so any page can be hit exactly.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type TegelPaginationProps = {
  title?: string;
  total?: number;
  perPage?: number;
  defaultPage?: number;
  onPage?: (page: number) => void;
};

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F4A3B5]";
const INKS = [
  ["#14523F", "#F4A3B5", "#D5E6B8"],
  ["#F4A3B5", "#14523F", "#FFFFFF"],
  ["#D5E6B8", "#14523F", "#F4A3B5"],
  ["#FFFFFF", "#14523F", "#F4A3B5"],
  ["#FFFFFF", "#F4A3B5", "#10241D"],
  ["#10241D", "#D5E6B8", "#F4A3B5"],
];
const CORNERS = [
  "",
  "M0 0H12A12 12 0 0 1 0 12Z",
  "M0 0H13L0 13Z",
  "M0 0H11V11H0Z",
  "M0 0H20A20 20 0 0 1 0 20Z",
  "M12 0H17A17 17 0 0 1 0 17V12A12 12 0 0 0 12 0Z",
  "M0 0Q18 2 20 20Q2 18 0 0Z",
];
const EDGES = ["", "M20 20L13 0H27Z", "M20 20Q10 10 20 0Q30 10 20 20Z", "M17 0H23V20H17Z", "M20 13L14 6L20 0L26 6Z", "M13 0H27A7 7 0 0 1 13 0Z"];
const CENTRES = ["", "M20 14L26 20L20 26L14 20Z", "M20 13a7 7 0 1 1 0 14a7 7 0 1 1 0-14Z", "M15 15H25V25H15Z", "M20 10L22.5 17.5L30 20L22.5 22.5L20 30L17.5 22.5L10 20L17.5 17.5Z"];

/** Every number gives its own tile, always the same one. */
function recipe(number: number) {
  let seed = (number * 2654435761) >>> 0 || 1;
  const pick = (size: number) => {
    seed = (Math.imul(seed ^ (seed >>> 15), 2246822519) ^ 0x9e3779b9) >>> 0;
    return seed % size;
  };
  const [base, one, two] = INKS[pick(INKS.length)];
  const corner = CORNERS[pick(CORNERS.length)];
  const edge = EDGES[corner ? pick(EDGES.length) : 1 + pick(EDGES.length - 1)];
  const centre = CENTRES[pick(CENTRES.length)];
  return { base, one, two, corner, edge, centre, swap: pick(2) > 0 };
}

function Design({ number }: { number: number }) {
  const { base, one, two, corner, edge, centre, swap } = recipe(number);
  return (
    <svg viewBox="0 0 40 40" className="block w-full" style={{ background: base }} aria-hidden="true">
      {[0, 90, 180, 270].map((turn) => (
        <g key={turn} transform={`rotate(${turn} 20 20)`}>
          <path d={corner} fill={swap ? two : one} />
          <path d={edge} fill={swap ? one : two} />
        </g>
      ))}
      <path d={centre} fill={edge ? base : one} />
    </svg>
  );
}

/** First, last, and the pages around the current one. A gap of a single page is filled in. */
function numbers(page: number, last: number): (number | "gap")[] {
  const near = [1, page - 1, page, page + 1, last].filter((value, i, all) => value >= 1 && value <= last && all.indexOf(value) === i).sort((a, b) => a - b);
  return near.flatMap((value, i) => {
    const before = near[i - 1] ?? value - 1;
    return value - before === 1 ? [value] : value - before === 2 ? [value - 1, value] : ["gap" as const, value];
  });
}

export default function TegelPagination({ title = "Every tile design", total = 2554, perPage = 12, defaultPage = 24, onPage }: TegelPaginationProps) {
  const last = Math.max(1, Math.ceil(total / perPage));
  const [page, setPage] = useState(Math.min(defaultPage, last));
  const [draft, setDraft] = useState<string | null>(null);
  const [scrub, setScrub] = useState<{ exact: number; pace: number } | null>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const grip = useRef({ x: 0, exact: 0 });
  const held = useRef<ReturnType<typeof setTimeout>>(undefined);
  const now = useRef(page);
  const id = useId();

  const turn = (next: number) => {
    const safe = Math.max(1, Math.min(last, Math.round(next)));
    if (safe === now.current) return;
    now.current = safe;
    setPage(safe);
    onPage?.(safe);
  };
  useEffect(() => {
    // The press can end anywhere, also outside the window.
    const stop = () => clearTimeout(held.current);
    addEventListener("pointerup", stop);
    addEventListener("blur", stop);
    return () => {
      stop();
      removeEventListener("pointerup", stop);
      removeEventListener("blur", stop);
    };
  }, []);

  /** Holding Previous or Next keeps turning, faster and faster. */
  const hold = (step: 1 | -1) => {
    let wait = 380;
    const again = () => {
      turn(now.current + step);
      wait = Math.max(28, wait * 0.82);
      held.current = setTimeout(again, wait);
    };
    turn(now.current + step);
    held.current = setTimeout(again, 420);
  };
  const start = (event: PointerEvent) => {
    if (event.button) return;
    const box = ruler.current!.getBoundingClientRect();
    ruler.current!.setPointerCapture(event.pointerId);
    const exact = 1 + ((event.clientX - box.left) / box.width) * (last - 1);
    grip.current = { x: event.clientX, exact };
    setScrub({ exact, pace: 1 });
    turn(exact);
  };
  const move = (event: PointerEvent) => {
    if (!scrub) return;
    const box = ruler.current!.getBoundingClientRect();
    const away = Math.max(0, box.top - event.clientY - 12, event.clientY - box.bottom - 12);
    const pace = 1 / (1 + (away / 28) ** 1.4);
    const exact = Math.max(1, Math.min(last, grip.current.exact + ((event.clientX - grip.current.x) / box.width) * (last - 1) * pace));
    grip.current = { x: event.clientX, exact };
    setScrub({ exact, pace });
    turn(exact);
  };
  const keys = (event: KeyboardEvent) => {
    const next = { ArrowRight: page + 1, ArrowUp: page + 1, ArrowLeft: page - 1, ArrowDown: page - 1, PageUp: page + 10, PageDown: page - 10, Home: 1, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    turn(next);
  };
  const jump = () => {
    if (draft) turn(+draft);
    setDraft(null);
  };

  const first = (page - 1) * perPage + 1;
  const final = Math.min(total, page * perPage);
  const part = ((scrub ? scrub.exact : page) - 1) / Math.max(1, last - 1);
  const say = (value: number) => value.toLocaleString("en");

  return (
    <section style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className="text-[clamp(30px,6cqw,42px)] leading-[1.1] font-bold tracking-[-0.015em]">{title}</h2>
          <p role="status" className="text-[18px] leading-7 tabular-nums">
            {say(first)} to {say(final)} of {say(total)}
          </p>
        </div>
        <ol className="mt-4 grid grid-cols-4 gap-0.5 @2xl:grid-cols-6">
          {Array.from({ length: perPage }, (_, i) =>
            first + i <= total ? (
              <li key={i}>
                <Design number={first + i} />
                <p className="pt-1 pb-1.5 text-[15px] leading-5 text-[#D5E6B8] tabular-nums">No. {say(first + i)}</p>
              </li>
            ) : (
              // Empty places keep the last page as tall as the others.
              <li key={i} aria-hidden="true">
                <div className="aspect-square border-2 border-[#3E6E5D]" />
                <p className="h-[30px]" />
              </li>
            ),
          )}
        </ol>

        <nav aria-label="Pages" className="mt-3">
          <div
            ref={ruler}
            role="slider"
            tabIndex={0}
            aria-label="Page"
            aria-valuemin={1}
            aria-valuemax={last}
            aria-valuenow={page}
            aria-valuetext={`Page ${page} of ${last}`}
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={() => setScrub(null)}
            onPointerCancel={() => setScrub(null)}
            onKeyDown={keys}
            className={`relative h-14 cursor-ew-resize touch-none select-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#F4A3B5]`}
          >
            <div className="absolute inset-x-0 top-1/2 flex h-5 -translate-y-1/2 justify-between" aria-hidden="true">
              {Array.from({ length: 54 }, (_, i) => (
                <i key={i} className={`w-0.5 ${i / 53 <= part ? "bg-[#F4A3B5]" : "bg-[#6E9A8A]"}`} />
              ))}
            </div>
            <span className="absolute top-1/2 grid h-11 min-w-16 -translate-x-1/2 -translate-y-1/2 place-items-center bg-[#F4A3B5] px-2 text-[20px] leading-none font-bold text-[#10241D] tabular-nums" style={{ left: `clamp(32px, ${part * 100}%, 100% - 32px)` }}>
              {page}
            </span>
          </div>
          <p className="min-h-7 text-[16px] leading-6 text-[#D5E6B8]" aria-hidden="true">
            {scrub ? (scrub.pace > 0.9 ? "Pull up or down for finer steps" : `${Math.max(2, Math.round(1 / scrub.pace))} times finer`) : "Drag the ruler, or type a page"}
          </p>
          <div className="mt-2 grid grid-cols-2 items-stretch gap-0.5 @lg:flex @lg:justify-between">
            {([-1, 1] as const).map((step) => (
              <button
                key={step}
                type="button"
                disabled={step < 0 ? page === 1 : page === last}
                onPointerDown={(event) => !event.button && hold(step)}
                onClick={(event) => event.detail === 0 && turn(page + step)}
                onContextMenu={(event) => event.preventDefault()}
                className={`h-13 touch-manipulation bg-[#D5E6B8] px-5 text-[18px] font-semibold text-[#10241D] select-none hover:bg-white disabled:opacity-45 ${step > 0 ? "@lg:order-3" : ""} ${FOCUS} focus-visible:outline-[#10241D]`}
              >
                {step < 0 ? "Previous" : "Next"}
              </button>
            ))}
            <div className="col-span-2 flex flex-1 flex-wrap items-stretch justify-center gap-0.5 @lg:order-2">
              {numbers(page, last).map((value, i) =>
                value === "gap" ? (
                  <span key={`gap-${i}`} className="grid w-7 place-items-center text-[18px]" aria-hidden="true">
                    …
                  </span>
                ) : (
                  <button
                    key={value}
                    type="button"
                    aria-label={`Page ${value}`}
                    aria-current={value === page ? "page" : undefined}
                    onClick={() => turn(value)}
                    className={`h-13 min-w-11 px-2 text-[18px] font-semibold tabular-nums ${value === page ? "bg-[#F4A3B5] text-[#10241D]" : "hover:bg-[#3E6E5D]"} ${FOCUS}`}
                  >
                    {value}
                  </button>
                ),
              )}
              <label className="ml-2 flex items-center gap-2 text-[17px]" htmlFor={`${id}-page`}>
                Page
                <input
                  id={`${id}-page`}
                  value={draft ?? ""}
                  placeholder={String(page)}
                  inputMode="numeric"
                  onChange={(event) => setDraft(event.target.value.replace(/\D/g, "").slice(0, 6))}
                  onBlur={jump}
                  onKeyDown={(event) => event.key === "Enter" && jump()}
                  className="h-13 w-16 bg-white px-2 text-center text-[18px] font-semibold text-[#10241D] tabular-nums outline-none placeholder:text-[#4A5C54] focus-visible:shadow-[0_0_0_3px_#F4A3B5]"
                />
              </label>
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
}
