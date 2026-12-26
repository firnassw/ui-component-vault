// Tegel Toast: messages that stack, wait while you read, and can be flicked away. A job keeps one message from
// start to finish, repeats are counted instead of piled up, and Undo really undoes.
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent } from "react";

export type ToastMessage = {
  id: string;
  text: string;
  kind?: "done" | "busy" | "failed";
  action?: { label: string; run: () => void };
  /** Seconds before it leaves. Leave out for messages that must stay. */
  stay?: number;
  count?: number;
  turn?: number;
};
export type ToastShelfProps = { messages: ToastMessage[]; onLeave: (id: string) => void };
export type ShelfOrder = { id: string; room: string; tiles: number };
export type TegelToastProps = { title?: string; orders?: ShelfOrder[]; onSend?: (order: ShelfOrder) => Promise<void> };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-3px] focus-visible:outline-[#10241D]";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Toast({ message, depth, lift, open, onLeave, onHeight }: { message: ToastMessage; depth: number; lift: number; open: boolean; onLeave: () => void; onHeight: (height: number) => void }) {
  const card = useRef<HTMLLIElement>(null);
  const clock = useRef<HTMLDivElement>(null);
  const timer = useRef<Animation | null>(null);
  const grip = useRef<{ x: number; time: number } | null>(null);
  const leave = useRef(onLeave);
  useEffect(() => {
    leave.current = onLeave;
  });

  const go = useCallback((towards: number) => {
    const node = card.current;
    if (!node || calm()) return leave.current();
    const move = node.animate([{}, { translate: `${towards * 120}% 0`, opacity: 0 }], { duration: 200, easing: "ease-in", fill: "forwards" });
    move.onfinish = () => leave.current();
  }, []);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => onHeight(card.current?.offsetHeight ?? 0));
    observer.observe(card.current!);
    return () => observer.disconnect();
  }, [onHeight]);
  // The row of tiles is the timer itself: when the last one is gone, so is the message.
  useEffect(() => {
    if (!message.stay) return;
    const run = clock.current!.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 100% 0 0)" }], { duration: message.stay * 1000, easing: "steps(16)", fill: "forwards" });
    run.onfinish = () => go(0);
    timer.current = run;
    return () => {
      run.onfinish = null;
      run.cancel();
      timer.current = null;
    };
  }, [message.stay, message.turn, go]);
  useEffect(() => {
    const run = timer.current;
    if (!run) return;
    const sync = () => (open || document.hidden ? run.pause() : run.play());
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [open, message.stay, message.turn]);

  const move = (event: PointerEvent<HTMLLIElement>) => {
    if (!grip.current) return;
    const x = event.clientX - grip.current.x;
    if (Math.abs(x) > 4 && !event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
    card.current!.style.translate = `${x}px 0`;
  };
  const drop = (event: PointerEvent<HTMLLIElement>) => {
    if (!grip.current) return;
    const x = event.clientX - grip.current.x;
    const speed = Math.abs(x) / Math.max(1, event.timeStamp - grip.current.time);
    grip.current = null;
    if (Math.abs(x) > 120 || (Math.abs(x) > 24 && speed > 0.4)) go(Math.sign(x));
    else card.current!.style.translate = "";
  };

  const failed = message.kind === "failed";
  return (
    <li
      ref={card}
      role={failed ? "alert" : undefined}
      onPointerDown={(event) => {
        if (!event.button && !(event.target as Element).closest("button")) grip.current = { x: event.clientX, time: event.timeStamp };
      }}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
      inert={!open && depth > 0}
      className={`absolute inset-x-0 bottom-0 cursor-grab touch-pan-y overflow-hidden shadow-[0_8px_28px_#10241D40] transition-[transform,opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none starting:translate-y-full starting:opacity-0 motion-reduce:transition-none ${failed ? "bg-[#B3202C] text-white" : "bg-white text-[#10241D]"}`}
      style={{ transform: open ? `translateY(${-lift}px)` : `translateY(${-depth * 12}px) scale(${1 - depth * 0.05})`, opacity: !open && depth > 2 ? 0 : 1, zIndex: 50 - depth }}
    >
      <div className="flex min-h-16 items-stretch">
        <p className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-4 text-[18px] leading-6 font-semibold">
          <span>{message.text}</span>
          {(message.count ?? 1) > 1 && <span className="bg-[#F4A3B5] px-2 text-[16px] leading-6 text-[#10241D] tabular-nums">{message.count} times</span>}
        </p>
        {message.action && (
          <button
            type="button"
            onClick={() => {
              message.action!.run();
              go(0);
            }}
            className={`shrink-0 px-4 text-[18px] font-semibold underline decoration-2 underline-offset-4 ${failed ? "hover:bg-[#8E1822] focus-visible:outline-white" : "hover:bg-[#D5E6B8]"} ${FOCUS}`}
          >
            {message.action.label}
          </button>
        )}
        {message.kind !== "busy" && (
          <button type="button" aria-label="Dismiss" onClick={() => go(1)} className={`grid w-12 shrink-0 place-items-center ${failed ? "hover:bg-[#8E1822] focus-visible:outline-white" : "hover:bg-[#D5E6B8]"} ${FOCUS}`}>
            <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden="true">
              <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </button>
        )}
      </div>
      <div ref={clock} className="grid h-3 grid-cols-[repeat(16,1fr)] gap-0.5 px-1 pb-1" aria-hidden="true">
        {message.stay ? Array.from({ length: 16 }, (_, i) => <i key={i} className="bg-[#14523F]" />) : message.kind === "busy" ? <i className="col-span-16 animate-pulse bg-[#F4A3B5] motion-reduce:animate-none" /> : null}
      </div>
    </li>
  );
}

export function ToastShelf({ messages, onLeave }: ToastShelfProps) {
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const shelf = useRef<HTMLDivElement>(null);
  const any = messages.length > 0;

  // The top layer keeps messages above dialogs. Showing it again lifts it over one that opened later.
  const newest = messages.at(-1)?.id;
  useLayoutEffect(() => {
    const node = shelf.current!;
    if (node.closest("[inert]")) return;
    if (node.matches(":popover-open")) node.hidePopover();
    if (any) node.showPopover();
  }, [any, newest]);
  useEffect(() => {
    if (!any) return;
    const keys = (event: KeyboardEvent) => {
      if (event.altKey && event.code === "KeyT") {
        event.preventDefault();
        shelf.current?.querySelector<HTMLElement>("li:not([inert]) button")?.focus();
      }
    };
    addEventListener("keydown", keys);
    return () => removeEventListener("keydown", keys);
  }, [any]);

  const front = [...messages].reverse();
  const lifts = front.map((_, i) => front.slice(0, i).reduce((sum, other) => sum + (heights[other.id] ?? 72) + 8, 0));
  const total = front.reduce((sum, message) => sum + (heights[message.id] ?? 72) + 8, 0);
  return (
    <div
      ref={shelf}
      popover="manual"
      role="region"
      aria-label="Messages, Alt T"
      style={TYPE}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => event.key === "Escape" && front[0] && onLeave(front[0].id)}
      className="fixed inset-auto right-4 bottom-4 m-0 w-[min(420px,calc(100vw-32px))] overflow-visible border-0 bg-transparent p-0"
    >
      <ol aria-live="polite" aria-relevant="additions text" className="relative" style={{ height: open ? total : (heights[front[0]?.id ?? ""] ?? 72) + 24 }}>
        {messages.map((message) => {
          const depth = front.indexOf(message);
          return (
            <Toast
              key={message.id}
              message={message}
              depth={depth}
              lift={lifts[depth]}
              open={open}
              onLeave={() => {
                setHeights(({ [message.id]: _gone, ...rest }) => rest);
                if (messages.length === 1) setOpen(false);
                onLeave(message.id);
              }}
              onHeight={(height) => setHeights((now) => (now[message.id] === height || !height ? now : { ...now, [message.id]: height }))}
            />
          );
        })}
      </ol>
    </div>
  );
}

const ORDERS: ShelfOrder[] = [
  { id: "0412", room: "Veranda", tiles: 330 },
  { id: "0415", room: "Kitchen wall", tiles: 120 },
  { id: "0419", room: "Bathroom", tiles: 96 },
  { id: "0421", room: "Front steps", tiles: 48 },
];

async function sample(order: ShelfOrder, again: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 1600));
  // The bathroom order fails until it is tried again, so the failure can be seen.
  if (order.id === "0419" && !again) throw new Error("Bathroom was not sent. The connection dropped.");
}

export default function TegelToast({ title = "Ready to send", orders = ORDERS, onSend }: TegelToastProps) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const [sent, setSent] = useState<string[]>([]);
  const id = useId();

  /** Adds a message, or changes the one with the same id in place. The same text again counts up. */
  const say = (next: ToastMessage) =>
    setMessages((now) => {
      const old = now.find((message) => message.id === next.id);
      if (!old) return [...now, next];
      const again = old.text === next.text ? (old.count ?? 1) + 1 : 1;
      return now.map((message) => (message === old ? { ...next, count: again, turn: (old.turn ?? 0) + 1 } : message));
    });
  const send = async (order: ShelfOrder, again = false) => {
    const key = `send-${order.id}`;
    setSent((now) => [...now, order.id]);
    say({ id: key, kind: "busy", text: `Sending ${order.room}` });
    try {
      await (onSend ? onSend(order) : sample(order, again));
      say({ id: key, kind: "done", text: `${order.room} is with the workshop`, stay: 5 });
    } catch (error) {
      setSent((now) => now.filter((other) => other !== order.id));
      say({ id: key, kind: "failed", text: error instanceof Error ? error.message : `${order.room} was not sent.`, action: { label: "Try again", run: () => void send(order, true) } });
    }
  };
  const shown = orders.filter((order) => !gone.includes(order.id));

  return (
    <section style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-9">
        <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">{title}</h2>
        <ul className="mt-5 grid min-h-[432px] content-start @xl:min-h-[300px] gap-0.5">
          {shown.map((order) => {
            const away = sent.includes(order.id);
            return (
              <li key={order.id} className="grid gap-x-4 bg-white text-[#10241D] @xl:grid-cols-[1fr_auto]">
                <div className="flex items-baseline gap-3 px-4 pt-4 pb-2 @xl:py-5">
                  <h3 id={`${id}-${order.id}`} className="text-[22px] leading-7 font-semibold">
                    {order.room}
                  </h3>
                  <p className="text-[17px] leading-6 tabular-nums">{order.tiles} tiles</p>
                </div>
                <div className="flex gap-0.5 @xl:h-full" role="group" aria-labelledby={`${id}-${order.id}`}>
                  {(
                    [
                      ["Copy number", () => {
                        void navigator.clipboard?.writeText(order.id).catch(() => {});
                        say({ id: `copy-${order.id}`, text: `Order ${order.id} copied`, stay: 4 });
                      }],
                      ["Archive", () => {
                        setGone((now) => [...now, order.id]);
                        say({ id: `archive-${order.id}`, text: `${order.room} archived`, stay: 7, action: { label: "Undo", run: () => setGone((now) => now.filter((other) => other !== order.id)) } });
                      }],
                      [away ? "Sent" : "Send", () => void send(order)],
                    ] as const
                  ).map(([label, act], i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={i === 2 && away}
                      onClick={act}
                      className={`min-h-13 flex-1 px-4 text-[17px] font-semibold whitespace-nowrap disabled:cursor-default ${i === 2 ? "min-w-20 bg-[#F4A3B5] hover:bg-[#D5E6B8] disabled:bg-[#EDF3E1]" : "bg-[#EDF3E1] hover:bg-[#D5E6B8]"} ${FOCUS}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
          {!shown.length && (
            <li className="flex flex-wrap items-center justify-between gap-4 border-2 border-[#D5E6B8] p-5 text-[20px] leading-7">
              Everything is archived.
              <button type="button" onClick={() => setGone([])} className={`h-12 bg-[#D5E6B8] px-5 text-[18px] font-semibold text-[#10241D] hover:bg-white ${FOCUS}`}>
                Bring all of it back
              </button>
            </li>
          )}
        </ul>
      </div>
      <ToastShelf messages={messages} onLeave={(key) => setMessages((now) => now.filter((message) => message.id !== key))} />
    </section>
  );
}
