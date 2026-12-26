// Tegel Switch: a switch you can tap, drag or flick. The sliding tile completes a flower when it is on, so the
// state reads without colour. It changes at once, saves in the background, and slides back if saving fails.
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";

export type TileSwitchProps = {
  on: boolean;
  onFlip: (next: boolean) => void;
  labelledBy: string;
  describedBy?: string;
  saving?: boolean;
  disabled?: boolean;
};
export type Setting = { id: string; name: string; detail: string; on: boolean };
export type TegelSwitchProps = {
  title?: string;
  settings?: Setting[];
  /** Saves one setting. Throw an Error with a readable reason to send the switch back. */
  onSave?: (id: string, on: boolean) => Promise<void>;
};

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#F4A3B5]";
const CELL = 52;
const FLOWER = "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z";
const LEAVES = "M20 20L24.5 9.1L30.9 9.1L30.9 15.5ZM20 20L30.9 24.5L30.9 30.9L24.5 30.9ZM20 20L15.5 30.9L9.1 30.9L9.1 24.5ZM20 20L9.1 15.5L9.1 9.1L15.5 9.1Z";

export function TileSwitch({ on, onFlip, labelledBy, describedBy, saving, disabled }: TileSwitchProps) {
  /** How far the tile is while a finger holds it, from 0 to 1. */
  const [pull, setPull] = useState<number | null>(null);
  // Kept in a ref as well, because a fast flick can end before React has drawn its first step.
  const grip = useRef({ x: 0, from: 0, at: 0, moved: false, trail: [] as [time: number, x: number][] });
  const spot = pull ?? (on ? 1 : 0);
  const lit = spot > 0.5;
  const colour = "transition-[fill] duration-200 motion-reduce:transition-none";

  const down = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button || disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grip.current = { x: event.clientX, from: on ? 1 : 0, at: on ? 1 : 0, moved: false, trail: [[event.timeStamp, event.clientX]] };
  };
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const hold = grip.current;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    if (!hold.moved && Math.abs(event.clientX - hold.x) < 4) return;
    hold.moved = true;
    hold.trail.push([event.timeStamp, event.clientX]);
    hold.at = Math.max(0, Math.min(1, hold.from + (event.clientX - hold.x) / CELL));
    setPull(hold.at);
  };
  const up = (event: PointerEvent<HTMLButtonElement>) => {
    if (!grip.current.moved) return;
    // Only the last moments count, so a finger that stops first is not a flick. Browsers merge moves within one
    // frame, so a quick flick may have no points of its own between the press and the release.
    const recent = [...grip.current.trail, [event.timeStamp, event.clientX] as const].filter(([time]) => event.timeStamp - time < 100);
    const [first, last] = [recent[0], recent.at(-1)];
    const speed = first && last && last[0] > first[0] ? (last[1] - first[1]) / (last[0] - first[0]) : 0;
    // A quick flick counts even when the tile has not reached the middle.
    const next = Math.abs(speed) > 0.2 ? speed > 0 : grip.current.at > 0.5;
    setPull(null);
    if (next !== on) onFlip(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-busy={saving || undefined}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={() => setPull(null)}
      onClick={() => {
        if (grip.current.moved) grip.current.moved = false;
        else onFlip(!on);
      }}
      className={`relative block shrink-0 touch-pan-y overflow-hidden bg-[#0A2E23] select-none disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS}`}
      style={{ width: CELL * 3, height: CELL }}
    >
      {/* The fixed half of the flower. */}
      <svg viewBox="0 0 40 40" width={CELL} height={CELL} className="absolute top-0 right-0" aria-hidden="true">
        <path d="M0 0H40V40H0Z" fill={lit ? "#D5E6B8" : "#3E6E5D"} className={colour} />
        <g transform="translate(-20 0)">
          <path d={LEAVES} fill={lit ? "#14523F" : "#2A5B4A"} className={colour} />
          <path d={FLOWER} fill={lit ? "#F4A3B5" : "#8DB0A1"} className={colour} />
        </g>
      </svg>
      {/* The sliding half turns as it travels and only fits at the end. */}
      <svg
        viewBox="0 0 40 40"
        width={CELL}
        height={CELL}
        aria-hidden="true"
        className={`absolute top-0 left-0 ${pull === null ? "transition-transform duration-300 ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none" : ""}`}
        style={{ transform: `translateX(${spot * CELL}px) rotate(${(1 - spot) * -90}deg)` }}
      >
        <path d="M0 0H40V40H0Z" fill={lit ? "#D5E6B8" : "#FFFFFF"} className={colour} />
        <g transform="translate(20 0)">
          <path d={LEAVES} fill={lit ? "#14523F" : "#A9BDB3"} className={colour} />
          <path d={FLOWER} fill={lit ? "#F4A3B5" : "#5B7A6D"} className={colour} />
        </g>
      </svg>
    </button>
  );
}

const SETTINGS: Setting[] = [
  { id: "ready", name: "Text me when tiles are ready", detail: "Once, on the morning they leave the workshop", on: true },
  { id: "spare", name: "Always add 10% spare", detail: "For cuts along the walls and later repairs", on: true },
  { id: "saturday", name: "Deliver on Saturdays", detail: "Between 8 and 11 in the morning", on: false },
  { id: "photos", name: "Show my floor to other customers", detail: "Photos only, never your address", on: false },
];

export default function TegelSwitch({ title = "Order settings", settings = SETTINGS, onSave }: TegelSwitchProps) {
  const [shown, setShown] = useState(() => Object.fromEntries(settings.map((item) => [item.id, item.on])));
  const [status, setStatus] = useState<Record<string, { kind: "saving" | "saved" | "failed"; text: string }>>({});
  const saved = useRef(Object.fromEntries(settings.map((item) => [item.id, item.on])));
  const turn = useRef<Record<string, number>>({});
  const alive = useRef(true);
  const id = useId();

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const save =
    onSave ??
    (async (key: string, on: boolean) => {
      await new Promise((resolve) => setTimeout(resolve, 900));
      if (key === "saturday" && on) throw new Error("No truck reaches your street on Saturdays, so this stays off.");
    });

  const flip = async (key: string, on: boolean) => {
    // Only the latest flip counts. An older answer that arrives late is ignored.
    const mine = (turn.current[key] = (turn.current[key] ?? 0) + 1);
    setShown((now) => ({ ...now, [key]: on }));
    setStatus((now) => ({ ...now, [key]: { kind: "saving", text: "Saving" } }));
    try {
      await save(key, on);
      if (!alive.current || turn.current[key] !== mine) return;
      saved.current[key] = on;
      setStatus((now) => ({ ...now, [key]: { kind: "saved", text: "Saved" } }));
    } catch (error) {
      if (!alive.current || turn.current[key] !== mine) return;
      setShown((now) => ({ ...now, [key]: saved.current[key] }));
      setStatus((now) => ({ ...now, [key]: { kind: "failed", text: error instanceof Error ? error.message : "That could not be saved. Try again." } }));
    }
  };

  const count = settings.filter((item) => shown[item.id]).length;
  const all = count === settings.length;

  return (
    <section style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-9">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pb-5">
          <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">{title}</h2>
          <button
            type="button"
            onClick={() => settings.forEach((item) => shown[item.id] === all && void flip(item.id, !all))}
            className={`h-11 bg-[#D5E6B8] px-4 text-[17px] font-semibold text-[#10241D] hover:bg-white ${FOCUS}`}
          >
            {all ? "Turn all off" : `Turn ${count ? "the rest" : "all"} on`}
          </button>
        </div>
        <ul>
          {settings.map((item) => {
            const state = status[item.id];
            return (
              <li key={item.id} className="flex items-center gap-5 border-t-2 border-[#3E6E5D] py-4">
                <div className="min-w-0 flex-1">
                  <h3 id={`${id}-${item.id}`} className="text-[20px] leading-6 font-semibold @2xl:text-[22px]">
                    {item.name}
                  </h3>
                  <p id={`${id}-${item.id}-note`} role="status" className={`mt-1 text-[16px] leading-5 ${state?.kind === "failed" ? "font-semibold text-[#F4A3B5]" : "text-[#D5E6B8]"}`}>
                    {state?.kind === "failed" ? state.text : state ? `${state.text}. ${item.detail}` : item.detail}
                  </p>
                </div>
                <TileSwitch on={shown[item.id]} onFlip={(on) => void flip(item.id, on)} saving={state?.kind === "saving"} labelledBy={`${id}-${item.id}`} describedBy={`${id}-${item.id}-note`} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
