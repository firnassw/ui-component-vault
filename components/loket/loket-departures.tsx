// Loket Departures: a live sailing board. The next boat you can catch is the headline, the rest are rows.
// The sample sailings are timed from the moment the board loads: pass your own sailings and status.
import { useEffect, useState } from "react";

export type LoketSailing = {
  id: string;
  to: string;
  vessel: string;
  pier: number;
  departs: Date;
  seats: number;
  lateBy?: number;
  cancelled?: string;
};
export type LoketDeparturesProps = {
  port?: string;
  sailings?: LoketSailing[];
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const MINUTE = 60_000;
const BOARDING = 10;

function sampleSailings(): LoketSailing[] {
  const start = Math.ceil(Date.now() / (5 * MINUTE)) * 5 * MINUTE;
  const at = (minutes: number) => new Date(start + minutes * MINUTE);
  return [
    { id: "s1", to: "Tanjung Sela", vessel: "KM Kelana", pier: 1, departs: at(-55), seats: 0 },
    { id: "s2", to: "Pulau Karang", vessel: "KM Camar", pier: 2, departs: at(-20), seats: 0 },
    { id: "s3", to: "Pasir Ombak", vessel: "KM Rajawali", pier: 2, departs: at(20), seats: 38 },
    { id: "s4", to: "Tanjung Sela", vessel: "KM Kelana", pier: 1, departs: at(35), seats: 112, lateBy: 15 },
    { id: "s5", to: "Pulau Karang", vessel: "KM Camar", pier: 3, departs: at(60), seats: 0, cancelled: "Waves too high" },
    { id: "s6", to: "Batu Lentera", vessel: "KM Pelikan", pier: 2, departs: at(85), seats: 6 },
    { id: "s7", to: "Pulau Karang", vessel: "KM Camar", pier: 3, departs: at(130), seats: 74 },
    { id: "s8", to: "Pasir Ombak", vessel: "KM Rajawali", pier: 2, departs: at(175), seats: 140 },
  ];
}

const clock = (time: number | Date) => new Date(time).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const leavesAt = (sailing: LoketSailing) => +sailing.departs + (sailing.lateBy ?? 0) * MINUTE;
const span = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60 ? `${minutes % 60} min` : ""}`.trim());

export default function LoketDepartures({ port = "Muara Lindu", sailings, status = "ready", onRetry }: LoketDeparturesProps) {
  const [sample] = useState(sampleSailings);
  const [now, setNow] = useState(() => Date.now());
  const [filter, setFilter] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(timer);
  }, []);

  const all = (sailings ?? sample).toSorted((a, b) => leavesAt(a) - leavesAt(b));
  const shown = all.filter((sailing) => !filter || sailing.to === filter);
  const sailed = shown.filter((sailing) => leavesAt(sailing) <= now);
  const coming = shown.filter((sailing) => leavesAt(sailing) > now);
  const next = coming.find((sailing) => !sailing.cancelled);
  const later = coming.filter((sailing) => sailing !== next);
  const minutesLeft = next ? Math.ceil((leavesAt(next) - now) / MINUTE) : 0;

  const remark = (sailing: LoketSailing) => {
    if (sailing.cancelled) {
      const instead = coming.find((other) => !other.cancelled && other.to === sailing.to && leavesAt(other) > leavesAt(sailing));
      return `${sailing.cancelled}. ${instead ? `Next boat there: ${clock(leavesAt(instead))}` : "No later boat today"}`;
    }
    if (sailing.lateBy) return `${sailing.lateBy} min late`;
    return sailing.seats < 10 ? `Only ${sailing.seats} seats left` : "On time";
  };

  return (
    <section className="@container bg-[#1B2A7A] text-white" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[1180px] px-4 py-6 @md:px-6 @4xl:px-10 @4xl:py-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="text-2xl leading-tight font-bold @2xl:text-3xl">Boats from {port}</h2>
          <p className="text-[17px]">
            Now <time style={{ fontFamily: FIGURES }} className="ml-1 text-3xl leading-none font-bold tabular-nums">{clock(now)}</time>
          </p>
        </div>

        {status === "loading" && (
          <div role="status" className="mt-6 grid h-64 place-items-center border-2 border-dashed border-[#8E9BDB] text-xl">Getting today's sailings</div>
        )}
        {status === "error" && (
          <div role="alert" className="mt-6 border-2 border-[#F9C3D0] p-6 text-xl">
            <p className="font-bold">The sailing list did not load.</p>
            <p className="mt-1 text-[17px]">Check the board at the pier, or try again in a moment.</p>
            {onRetry && (
              <button type="button" onClick={onRetry} className="mt-4 min-h-11 cursor-pointer rounded-md bg-white px-4 text-[17px] font-bold text-[#1B2A7A] hover:bg-[#FFE27A] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">
                Load it again
              </button>
            )}
          </div>
        )}

        {status === "ready" && (
          <>
            <div role="group" aria-label="Show boats to" className="mt-4 flex flex-wrap gap-x-5">
              {[null, ...new Set(all.map((sailing) => sailing.to))].map((to) => (
                <button
                  key={to}
                  type="button"
                  aria-pressed={filter === to}
                  onClick={() => setFilter(to)}
                  className={`min-h-11 cursor-pointer text-[17px] decoration-[3px] underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-white ${filter === to ? "font-bold text-[#FFE27A] underline" : "text-white"}`}
                >
                  {to ?? "All ports"}
                </button>
              ))}
            </div>

            {next ? (
              <article className="mt-3 grid gap-x-8 gap-y-4 bg-[#FFE27A] p-4 text-[#1B2A7A] @md:p-6 @3xl:grid-cols-[auto_1fr_auto] @3xl:items-end">
                <time dateTime={new Date(leavesAt(next)).toISOString()} style={{ fontFamily: FIGURES }} className="text-[clamp(80px,34cqw,208px)] leading-[0.74] font-extrabold tracking-tight tabular-nums @3xl:text-[clamp(150px,19cqw,224px)]">
                  {clock(leavesAt(next))}
                </time>
                <div>
                  <h3 className="text-3xl leading-none font-extrabold @3xl:text-4xl">{next.to}</h3>
                  <p className="mt-2 text-[17px]">{next.vessel}, {next.seats} seats left{next.lateBy ? `, ${next.lateBy} min late` : ""}</p>
                  <p className="mt-1 text-[17px] font-bold">{minutesLeft <= BOARDING ? `Boarding now, leaves in ${span(minutesLeft)}` : `Leaves in ${span(minutesLeft)}`}</p>
                </div>
                <p className="flex items-baseline gap-2 border-t-2 border-[#1B2A7A] pt-3 @3xl:flex-col @3xl:items-center @3xl:gap-0 @3xl:border-t-0 @3xl:border-l-2 @3xl:py-1 @3xl:pl-7">
                  <span className="text-[17px]">Pier</span>
                  <span style={{ fontFamily: FIGURES }} className="text-4xl leading-none font-extrabold @3xl:text-8xl @3xl:leading-[0.8]">{next.pier}</span>
                </p>
              </article>
            ) : (
              <p className="mt-3 border-2 border-dashed border-[#8E9BDB] p-6 text-xl">
                No more boats{filter ? ` to ${filter}` : ""} today.{" "}
                {filter && (
                  <button type="button" onClick={() => setFilter(null)} className="cursor-pointer font-bold underline decoration-2 underline-offset-4 focus-visible:outline-3 focus-visible:outline-white">
                    Show all ports
                  </button>
                )}
              </p>
            )}

            <ul>
              {later.map((sailing) => (
                <li key={sailing.id} className="grid grid-cols-[84px_1fr_auto] items-baseline gap-x-3 border-b border-[#6F7EC9] pt-3.5 pb-3 @3xl:grid-cols-[120px_1.1fr_1fr_80px_1.3fr] @3xl:items-center @3xl:py-3">
                  <span style={{ fontFamily: FIGURES }} className="text-4xl leading-none font-bold tabular-nums @3xl:text-5xl">
                    <span className={sailing.cancelled ? "line-through decoration-2" : ""}>{clock(leavesAt(sailing))}</span>
                  </span>
                  <span className={`text-xl leading-tight font-bold @3xl:text-2xl ${sailing.cancelled ? "line-through decoration-2" : ""}`}>{sailing.to}</span>
                  <span className="hidden text-[17px] text-[#C9D1F5] @3xl:block">{sailing.vessel}</span>
                  <span className="text-[17px]">{sailing.cancelled ? "" : `Pier ${sailing.pier}`}</span>
                  <span className={`col-span-2 col-start-2 text-[17px] leading-snug @3xl:col-span-1 @3xl:col-start-auto ${sailing.cancelled ? "text-[#F9C3D0]" : sailing.lateBy || sailing.seats < 10 ? "text-[#FFE27A]" : "text-[#C9D1F5]"}`}>
                    {sailing.cancelled && <strong>Cancelled. </strong>}
                    {remark(sailing)}
                    {sailing.lateBy ? <span className="text-[#C9D1F5]">, was {clock(sailing.departs)}</span> : null}
                  </span>
                </li>
              ))}
            </ul>

            {sailed.length > 0 && (
              <details className="mt-2 text-[17px] text-[#C9D1F5]">
                <summary className="flex min-h-11 w-fit cursor-pointer items-center underline decoration-1 underline-offset-4 hover:text-white focus-visible:outline-3 focus-visible:outline-white">Already sailed ({sailed.length})</summary>
                <ul className="pb-2">
                  {sailed.map((sailing) => (
                    <li key={sailing.id} className="py-1 tabular-nums">{clock(leavesAt(sailing))} to {sailing.to}, {sailing.vessel}</li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </section>
  );
}
