// Tegel Button: a button that sees its job through. It lays tiles as work is reported, says why it failed,
// can be taken back for a few seconds, and wants a longer press before it destroys anything.
import { useEffect, useId, useRef, useState } from "react";

export type JobTools = { report: (share: number) => void; signal: AbortSignal };
export type WorkButtonProps = {
  label: string;
  busy: string;
  /** Does the work. Resolve with a short result, or throw an Error whose message people can act on. */
  run: (tools: JobTools) => Promise<string>;
  tone?: "solid" | "plain" | "danger";
  /** Seconds in which the press can still be taken back. */
  undoFor?: number;
  /** Seconds the button has to be held. A press from a screen reader asks for a second press instead. */
  holdFor?: number;
  disabled?: boolean;
  onDone?: () => void;
};
export type TegelButtonProps = {
  title?: string;
  detail?: string;
  onSave?: WorkButtonProps["run"];
  onSend?: WorkButtonProps["run"];
  onCancel?: WorkButtonProps["run"];
};

type Phase = "idle" | "started" | "busy" | "undo" | "holding" | "armed" | "done" | "failed";

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
const TONES = {
  solid: ["bg-[#14523F] text-white hover:bg-[#10241D]", "bg-[#F4A3B5] text-[#10241D]", "#14523F"],
  plain: ["bg-white text-[#10241D] hover:bg-[#F6FAEE]", "bg-[#14523F] text-white", "#FFFFFF"],
  danger: ["bg-white text-[#B3202C] hover:bg-[#FFF3F4]", "bg-[#B3202C] text-white", "#FFFFFF"],
};
const ROWS = 4;

/** Cuts a layer to the first tiles, counted top to bottom and then left to right. */
function laid(share: number, width: number, height: number) {
  const side = height / ROWS;
  const count = Math.round(Math.min(1, share) * Math.ceil(width / side) * ROWS);
  const x = Math.floor(count / ROWS) * side;
  const y = (count % ROWS) * side;
  return `polygon(0 0, ${x + side}px 0, ${x + side}px ${y}px, ${x}px ${y}px, ${x}px 100%, 0 100%)`;
}

export function WorkButton({ label, busy, run, tone = "solid", undoFor = 0, holdFor = 0, disabled, onDone }: WorkButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [share, setShare] = useState(0);
  const [note, setNote] = useState("");
  const [size, setSize] = useState([0, 72]);
  const box = useRef<HTMLButtonElement>(null);
  const stop = useRef(() => {});

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize([entry.target.clientWidth, entry.target.clientHeight]));
    observer.observe(box.current!);
    return () => {
      observer.disconnect();
      stop.current();
    };
  }, []);

  /** Moves the tiles from one share to another in the given time, then calls back. */
  const sweep = (from: number, to: number, seconds: number, then: () => void) => {
    stop.current();
    let frame = 0;
    const begin = performance.now();
    const step = (now: number) => {
      const part = Math.min(1, (now - begin) / (seconds * 1000));
      setShare(from + (to - from) * part);
      if (part < 1) frame = requestAnimationFrame(step);
      else then();
    };
    frame = requestAnimationFrame(step);
    stop.current = () => cancelAnimationFrame(frame);
  };
  const later = (seconds: number, then: () => void) => {
    const timer = setTimeout(then, seconds * 1000);
    stop.current = () => clearTimeout(timer);
  };
  const rest = () => {
    setPhase("idle");
    setShare(0);
    setNote("");
  };

  const work = async () => {
    stop.current();
    const abort = new AbortController();
    stop.current = () => abort.abort();
    setNote("");
    setShare(0);
    setPhase("started");
    // Fast jobs never flash a busy label.
    const slow = setTimeout(() => setPhase("busy"), 150);
    try {
      const result = await run({ signal: abort.signal, report: (value) => !abort.signal.aborted && setShare(value) });
      clearTimeout(slow);
      if (abort.signal.aborted) return;
      setShare(1);
      setNote(result);
      setPhase("done");
      onDone?.();
      later(3, rest);
    } catch (error) {
      clearTimeout(slow);
      if (abort.signal.aborted) return;
      setShare(0);
      setNote(error instanceof Error ? error.message : "Something went wrong. Nothing was changed.");
      setPhase("failed");
    }
  };
  const press = () => {
    if (phase === "undo") {
      stop.current();
      rest();
      setNote("Taken back. Nothing was sent.");
      return;
    }
    if (undoFor && phase !== "failed") {
      setNote("");
      setPhase("undo");
      sweep(1, 0, undoFor, work);
      return;
    }
    void work();
  };
  const hold = () => {
    if (phase !== "idle" && phase !== "failed" && phase !== "armed") return;
    setNote("");
    setPhase("holding");
    sweep(0, 1, holdFor, work);
  };
  const letGo = () => {
    if (phase !== "holding") return;
    setPhase("idle");
    sweep(share, 0, share * 0.35, () => setNote(`Keep holding for ${holdFor} seconds to confirm.`));
  };

  const working = phase === "started" || phase === "busy";
  const text = { idle: label, started: label, busy, undo: "Undo", holding: "Keep holding", armed: "Press again to confirm", done: note, failed: "Try again" }[phase];
  const side = phase === "undo" ? `${Math.ceil(share * undoFor)} s` : phase === "busy" ? `${Math.round(share * 100)}%` : "";
  const [base, top, joint] = TONES[tone];
  const face = (
    <span className="flex h-full items-center justify-between gap-4 px-5">
      <span className="truncate leading-[1.3]">{text}</span>
      <span className="shrink-0 tabular-nums">{side}</span>
    </span>
  );

  return (
    <div>
      <button
        ref={box}
        type="button"
        disabled={disabled}
        aria-disabled={working || undefined}
        aria-busy={working || undefined}
        onPointerDown={(event) => {
          if (holdFor && event.button === 0) hold();
        }}
        onPointerUp={letGo}
        onPointerLeave={letGo}
        onPointerCancel={letGo}
        onContextMenu={(event) => holdFor && event.preventDefault()}
        onKeyDown={(event) => {
          if (!holdFor || (event.key !== " " && event.key !== "Enter")) return;
          event.preventDefault();
          if (!event.repeat) hold();
        }}
        onKeyUp={letGo}
        onBlur={letGo}
        onClick={(event) => {
          if (working || phase === "done") return;
          if (!holdFor) press();
          // No pointer was involved, so this comes from assistive technology, which cannot hold.
          else if (event.detail === 0) {
            if (phase === "armed") void work();
            else {
              setPhase("armed");
              later(4, rest);
            }
          }
        }}
        className={`relative block h-[72px] w-full touch-manipulation overflow-hidden text-left text-[22px] leading-none font-semibold transition-colors select-none active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-progress ${base} ${FOCUS}`}
      >
        {face}
        <span
          aria-hidden="true"
          className={`absolute inset-0 ${top}`}
          style={{
            clipPath: laid(share, size[0], size[1]),
            backgroundImage: `linear-gradient(90deg, ${joint} 1px, #0000 1px), linear-gradient(${joint} 1px, #0000 1px)`,
            backgroundSize: `${size[1] / ROWS}px ${size[1] / ROWS}px`,
            backgroundPosition: "-1px -1px",
          }}
        >
          {/* The label sits on a calm strip, so the joints never cross the letters. */}
          <span className={`absolute inset-x-0 top-1/4 bottom-1/4 ${top}`}>{face}</span>
        </span>
      </button>
      <p role="status" className={`min-h-7 pt-1.5 text-[15px] leading-5 ${phase === "failed" ? "font-semibold text-[#B3202C]" : "text-[#10241D]"}`}>
        {phase === "done" ? <span className="sr-only">{note}</span> : note}
      </p>
    </div>
  );
}

const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

const PETALS = "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z";
const CORNERS = "M0 0H9A9 9 0 0 1 0 9ZM40 0V9A9 9 0 0 1 31 0ZM40 40H31A9 9 0 0 1 40 31ZM0 40V31A9 9 0 0 1 9 40Z";

export default function TegelButton({
  title = "Veranda floor",
  detail = "Melati, 12 m². That is 300 tiles, plus 30 spare.",
  onSave,
  onSend,
  onCancel,
}: TegelButtonProps) {
  const [cut, setCut] = useState(false);
  const [gone, setGone] = useState(false);
  const line = useRef(false);
  const floor = useId();

  // Sample jobs, used until real ones are passed in.
  const save: WorkButtonProps["run"] = async ({ report, signal }) => {
    for (let part = 0; part <= 20; part++) {
      if (part === 9 && line.current) throw new Error("The connection dropped at 45%. Your changes are still here.");
      report(part / 20);
      await pause(90, signal);
    }
    return "Saved";
  };
  const send: WorkButtonProps["run"] = async ({ report, signal }) => {
    if (line.current) throw new Error("The workshop could not be reached. The order was not sent.");
    report(0.5);
    await pause(700, signal);
    return "Sent to the workshop";
  };

  return (
    <section style={TYPE} className="@container w-full bg-[#D5E6B8] text-[#10241D]">
      <div className="grid gap-6 p-5 @2xl:grid-cols-[5fr_7fr] @2xl:gap-8 @2xl:p-8">
        <div className={`flex flex-col transition-opacity ${gone ? "opacity-40" : ""}`}>
          <svg viewBox="0 0 80 80" className="hidden w-full @2xl:block" aria-hidden="true">
            <defs>
              <pattern id={floor} width="40" height="40" patternUnits="userSpaceOnUse">
                <path fill="#14523F" d="M0 0H39.5V39.5H0Z" />
                <path fill="#D5E6B8" d={CORNERS} />
                <path fill="#F4A3B5" d={PETALS} />
                <circle cx="20" cy="20" r="3" fill="#FFFFFF" />
              </pattern>
            </defs>
            <path fill={`url(#${floor})`} d="M0 0H79.5V79.5H0Z" />
          </svg>
          <h2 className="text-[34px] leading-[1.05] font-bold tracking-[-0.01em] @2xl:mt-5">{title}</h2>
          <p className="mt-2 max-w-[34ch] text-[17px] leading-6">{gone ? "This order is cancelled." : detail}</p>
        </div>
        <div className="flex flex-col justify-between gap-3">
          <div>
            <WorkButton label="Save changes" busy="Saving" run={onSave ?? save} tone="plain" disabled={gone} />
            <WorkButton label="Send to workshop" busy="Sending" run={onSend ?? send} undoFor={5} disabled={gone} />
            <WorkButton
              key={`cancel-${gone}`}
              label="Hold to cancel order"
              busy="Cancelling"
              tone="danger"
              holdFor={1.2}
              disabled={gone}
              run={onCancel ?? (async ({ signal }) => (await pause(400, signal), "Order cancelled"))}
              onDone={() => setTimeout(() => setGone(true), 1400)}
            />
          </div>
          <div className="flex min-h-11 items-center">
            {gone ? (
              <button type="button" onClick={() => setGone(false)} className={`h-11 bg-[#10241D] px-4 text-[17px] font-semibold text-white hover:bg-[#14523F] ${FOCUS}`}>
                Bring the order back
              </button>
            ) : (
              <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px]">
                <input
                  type="checkbox"
                  checked={cut}
                  onChange={(event) => {
                    setCut(event.target.checked);
                    line.current = event.target.checked;
                  }}
                  className={`size-6 shrink-0 cursor-pointer appearance-none border-2 border-[#10241D] bg-white checked:bg-[#10241D] checked:shadow-[inset_0_0_0_4px_#fff] ${FOCUS}`}
                />
                Drop the connection, to see it fail
              </label>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
