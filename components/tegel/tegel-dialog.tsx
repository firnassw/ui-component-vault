// Tegel Dialog: a dialog that grows out of the row you pressed and goes back into it. It will not lose your
// changes: closing with unsaved work names what changed and asks, without opening a second dialog.
import { useCallback, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";

export type FloorOrder = { id: string; room: string; pattern: number; tiles: number; grout: string; note: string };
export type TegelDialogProps = { title?: string; orders?: FloorOrder[]; onSave?: (order: FloorOrder) => void };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
const GLIDE = "cubic-bezier(0.22, 1, 0.36, 1)";
const GROUTS = [
  ["White", "#FFFFFF"],
  ["Leaf", "#D5E6B8"],
  ["Peony", "#F4A3B5"],
  ["Black", "#10241D"],
] as const;
const PATTERNS = [
  ["Melati", "#14523F", "#F4A3B5", "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z"],
  ["Bintang", "#F4A3B5", "#14523F", "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z"],
  ["Ceplok", "#FFFFFF", "#14523F", "M0 0Q20 0 20 20Q0 20 0 0ZM40 0Q40 20 20 20Q20 0 40 0ZM40 40Q20 40 20 20Q40 20 40 40ZM0 40Q0 20 20 20Q20 40 0 40Z"],
  ["Papan", "#FFFFFF", "#10241D", "M0 0H20V20H0ZM20 20H40V40H20Z"],
] as const;
const ORDERS: FloorOrder[] = [
  { id: "0412", room: "Veranda", pattern: 0, tiles: 330, grout: "White", note: "" },
  { id: "0415", room: "Kitchen wall", pattern: 1, tiles: 120, grout: "Leaf", note: "Cut around two sockets" },
  { id: "0419", room: "Bathroom", pattern: 2, tiles: 96, grout: "Black", note: "" },
  { id: "0421", room: "Front steps", pattern: 3, tiles: 48, grout: "White", note: "" },
];

function Tile({ pattern, grout, className = "" }: { pattern: number; grout?: string; className?: string }) {
  const [, base, ink, path] = PATTERNS[pattern];
  const line = GROUTS.find(([name]) => name === grout)?.[1];
  return (
    <svg viewBox="0 0 80 80" className={`block ${className}`} aria-hidden="true">
      <path d="M0 0H80V80H0Z" fill={line ?? base} />
      {[[0, 0], [40, 0], [0, 40], [40, 40]].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x + 0.9} ${y + 0.9}) scale(0.955)`}>
          <path d="M0 0H40V40H0Z" fill={base} />
          <path d={path} fill={ink} />
        </g>
      ))}
    </svg>
  );
}

/** The same tiles, repeated to fill whatever space the dialog has. */
function Floor({ pattern, grout, id }: { pattern: number; grout: string; id: string }) {
  const [, base, ink, path] = PATTERNS[pattern];
  return (
    <svg className="block size-full" aria-hidden="true">
      <pattern id={id} width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M0 0H100V100H0Z" fill={GROUTS.find(([name]) => name === grout)?.[1]} />
        <g transform="translate(2.2 2.2) scale(2.39)">
          <path d="M0 0H40V40H0Z" fill={base} />
          <path d={path} fill={ink} />
        </g>
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function TegelDialog({ title = "Floors in progress", orders: given = ORDERS, onSave }: TegelDialogProps) {
  const [orders, setOrders] = useState(given);
  const [draft, setDraft] = useState<FloorOrder | null>(null);
  const [asking, setAsking] = useState(false);
  const [said, setSaid] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const leaving = useRef(false);
  const id = useId();

  const saved = orders.find((order) => order.id === draft?.id);
  const changes = draft && saved ? (["tiles", "grout", "note"] as const).filter((key) => draft[key] !== saved[key]) : [];
  const names = { tiles: "the tile count", grout: "the grout", note: "the note" };
  const list = changes.map((key) => names[key]).join(", ").replace(/, ([^,]*)$/, " and $1");

  /** Runs between the row and the dialog. The white plate stretches, the picture flies, the text only fades. */
  const travel = useCallback((order: string, back: boolean) => {
    const row = document.getElementById(`${id}-${order}`);
    if (!row || matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
    const options: KeyframeAnimationOptions = { duration: back ? 220 : 380, easing: GLIDE, direction: back ? "reverse" : "normal", fill: "both" };
    const from = (target: HTMLElement, source: Element, crop: boolean) => {
      const a = source.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const wide = a.width / b.width;
      // The picture keeps its proportions and is cropped. The plain plate can simply stretch.
      const tall = crop ? wide : a.height / b.height;
      const hidden = crop ? Math.max(0, 100 - (a.height / wide / b.height) * 100) : 0;
      return target.animate(
        [
          { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${wide}, ${tall})`, clipPath: `inset(0 0 ${hidden}% 0)` },
          { transform: "none", clipPath: "inset(0 0 0 0)" },
        ],
        options,
      );
    };
    const fade = body.current!.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], options);
    const shade = dialog.current!.animate([{ opacity: 0 }, { opacity: 1 }], { ...options, pseudoElement: "::backdrop" });
    const moves = [from(plate.current!, row, false), from(art.current!, row.querySelector("svg")!, true), fade, shade];
    return Promise.all(moves.map((move) => move.finished)).then(() => moves.forEach((move) => move.cancel()));
  }, [id]);

  const openFor = draft?.id;
  useLayoutEffect(() => {
    if (!openFor) return;
    dialog.current!.showModal();
    void travel(openFor, false);
    // Depends on the id alone, so typing in the form does not replay it.
  }, [openFor, travel]);

  const leave = async () => {
    if (!draft || leaving.current) return;
    leaving.current = true;
    const row = document.getElementById(`${id}-${draft.id}`);
    row?.scrollIntoView({ block: "nearest" });
    await travel(draft.id, true);
    dialog.current?.close();
    leaving.current = false;
    setDraft(null);
    setAsking(false);
  };
  const tryToLeave = () => {
    if (!changes.length) return void leave();
    setAsking(true);
    requestAnimationFrame(() => keep.current?.focus());
  };
  const save = (event?: FormEvent) => {
    event?.preventDefault();
    if (!draft) return;
    setOrders((now) => now.map((order) => (order.id === draft.id ? draft : order)));
    onSave?.(draft);
    setSaid(changes.length ? `${draft.room} saved` : "");
    void leave();
  };
  const edit = (change: Partial<FloorOrder>) => {
    setDraft((now) => now && { ...now, ...change });
    setAsking(false);
  };

  return (
    <section style={TYPE} className="@container w-full bg-[#D5E6B8] text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">{title}</h2>
        <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-0.5">
          {orders.map((order) => (
            <li key={order.id}>
              <button
                id={`${id}-${order.id}`}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setSaid("");
                  setDraft(order);
                }}
                className={`group flex w-full items-center gap-4 bg-white text-left hover:bg-[#F4A3B5] ${FOCUS} focus-visible:relative focus-visible:z-10`}
              >
                <Tile pattern={order.pattern} grout={order.grout} className="size-[92px] shrink-0" />
                <span className="min-w-0 flex-1 py-2">
                  <b className="block text-[22px] leading-7 font-semibold">{order.room}</b>
                  <span className="block truncate text-[17px] leading-6">
                    {order.tiles} tiles of {PATTERNS[order.pattern][0]}
                    {order.note && `. ${order.note}`}
                  </span>
                </span>
                <span className="pr-5 text-[18px] font-semibold underline decoration-2 underline-offset-4">Edit</span>
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className="min-h-8 pt-3 text-[17px] leading-5 font-semibold">
          {said}
        </p>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        onCancel={(event) => {
          event.preventDefault();
          tryToLeave();
        }}
        onPointerDown={(event) => event.target === dialog.current && tryToLeave()}
        style={TYPE}
        className="mx-auto mt-auto mb-0 w-full max-w-full overflow-visible bg-transparent p-0 text-[#10241D] backdrop:bg-[#10241D]/70 sm:my-auto sm:w-[600px]"
      >
        {draft && (
          <div className="relative">
            <div ref={plate} className="absolute inset-0 origin-top-left bg-white" />
            <form onSubmit={save} className="relative grid sm:grid-cols-[200px_1fr]">
              <div ref={art} className="origin-top-left overflow-hidden max-sm:h-[102px]">
                <Floor pattern={draft.pattern} grout={draft.grout} id={`${id}-floor`} />
              </div>
              <div ref={body} className="flex flex-col gap-5 p-5 sm:col-start-2 sm:p-6">
                <h3 id={`${id}-title`} className="text-[34px] leading-[1.05] font-bold tracking-[-0.01em]">
                  {draft.room}
                </h3>
                <div>
                  <label htmlFor={`${id}-tiles`} className="text-[17px] font-semibold">
                    Tiles
                  </label>
                  <div className="mt-1.5 flex gap-0.5">
                    {([-10, 10] as const).map((step, i) => (
                      <button key={step} type="button" aria-label={step < 0 ? "Ten fewer" : "Ten more"} onClick={() => edit({ tiles: Math.max(1, draft.tiles + step) })} className={`h-12 w-14 bg-[#D5E6B8] text-[22px] font-semibold hover:bg-[#F4A3B5] ${i ? "order-3" : ""} ${FOCUS}`}>
                        {step < 0 ? "−" : "+"}
                      </button>
                    ))}
                    <input
                      id={`${id}-tiles`}
                      value={draft.tiles || ""}
                      inputMode="numeric"
                      required
                      onChange={(event) => edit({ tiles: Number(event.target.value.replace(/\D/g, "").slice(0, 5)) })}
                      className={`h-12 w-full min-w-0 bg-[#F1F6E7] text-center text-[22px] font-semibold tabular-nums ${FOCUS}`}
                    />
                  </div>
                </div>
                <fieldset>
                  <legend className="text-[17px] font-semibold">Grout</legend>
                  <div className="mt-1.5 grid grid-cols-4 gap-0.5">
                    {GROUTS.map(([name, colour]) => (
                      <label key={name} className="cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#10241D]">
                        <input type="radio" name={`${id}-grout`} checked={draft.grout === name} onChange={() => edit({ grout: name })} className="peer sr-only" />
                        <span className="block h-9 border-2 border-[#10241D]" style={{ background: colour }} />
                        <span className="block py-1 text-center text-[16px] leading-5 peer-checked:bg-[#10241D] peer-checked:font-semibold peer-checked:text-white">{name}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="text-[17px] font-semibold">
                  Note for the tile setter
                  <textarea
                    rows={2}
                    value={draft.note}
                    maxLength={160}
                    onChange={(event) => edit({ note: event.target.value })}
                    className={`mt-1.5 block w-full resize-none bg-[#F1F6E7] p-3 text-[18px] leading-6 font-normal ${FOCUS}`}
                  />
                </label>
                <div className={`-m-5 mt-0 min-h-[104px] p-5 sm:-m-6 sm:mt-0 sm:p-6 ${asking ? "bg-[#F4A3B5]" : ""}`}>
                  {asking && <p role="alert" className="mb-3 text-[18px] leading-6 font-semibold">You changed {list}. Keep that?</p>}
                  <div className="flex gap-0.5">
                    <button ref={keep} type="submit" className={`h-14 flex-1 bg-[#14523F] px-4 text-[19px] font-semibold text-white hover:bg-[#10241D] ${FOCUS}`}>
                      {asking ? "Keep and close" : "Save"}
                    </button>
                    <button type="button" onClick={asking ? leave : tryToLeave} className={`h-14 flex-1 px-4 text-[19px] font-semibold ${asking ? "bg-white text-[#B3202C] hover:bg-[#FFF3F4]" : "bg-[#D5E6B8] hover:bg-[#C3D99D]"} ${FOCUS}`}>
                      {asking ? "Throw it away" : "Close"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </dialog>
    </section>
  );
}
