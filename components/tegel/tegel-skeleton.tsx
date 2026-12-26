// Tegel Skeleton: loading shapes that cannot be wrong, because they are measured from the real component. It is laid
// out invisibly with sample content, every line and picture is measured, and tiles are drawn in those places.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type SkeletonProps = {
  loading: boolean;
  /** The same markup filled with typical content. Only its measurements are used. */
  sample: ReactNode;
  children: ReactNode;
  /** Milliseconds to wait before drawing anything, so fast answers never flash. */
  wait?: number;
  label?: string;
};
export type OrderCard = { room: string; pattern: string; about: string; facts: [string, string][]; steps: string[] };
export type TegelSkeletonProps = { order?: OrderCard; load?: () => Promise<OrderCard> };
type Shape = { x: number; y: number; width: number; height: number };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";

/** Finds every line of text, picture and button, relative to the box they are in. */
function measure(box: HTMLElement): Shape[] {
  const origin = box.getBoundingClientRect();
  // Inside something scaled with a transform, screen sizes have to be turned back into layout sizes.
  const scale = origin.width / box.offsetWidth || 1;
  const shapes: Shape[] = [];
  const add = (rect: DOMRect, trim = 0) => {
    if (rect.width < 2 || rect.height < 2) return;
    shapes.push({ x: (rect.left - origin.left) / scale, y: (rect.top - origin.top + (rect.height * trim) / 2) / scale, width: rect.width / scale, height: (rect.height * (1 - trim)) / scale });
  };
  const walk = (node: Node) => {
    if (node instanceof Element && (node.matches("img, svg, button, input, video, [data-solid]"))) return add(node.getBoundingClientRect());
    if (node.nodeType === Node.TEXT_NODE && node.textContent!.trim()) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const lines: DOMRect[] = [];
      for (const rect of range.getClientRects()) {
        const last = lines.at(-1);
        if (last && Math.abs(last.top - rect.top) < 2) lines[lines.length - 1] = new DOMRect(last.left, last.top, rect.right - last.left, last.height);
        else lines.push(rect);
      }
      for (const line of lines) add(line, 0.42);
    }
    node.childNodes.forEach(walk);
  };
  walk(box);
  return shapes;
}

export function Skeleton({ loading, sample, children, wait = 200, label = "Loading" }: SkeletonProps) {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [drawn, setDrawn] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!loading) return;
    const read = () => box.current && setShapes(measure(box.current));
    read();
    // Fonts and width change the lines, so measure again when they do.
    const observer = new ResizeObserver(read);
    observer.observe(box.current!);
    void document.fonts?.ready.then(read);
    const timer = setTimeout(() => setDrawn(true), wait);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      setDrawn(false);
    };
  }, [loading, wait]);

  return (
    <div className="relative" aria-busy={loading}>
      <div ref={box} inert={loading} aria-hidden={loading || undefined} className={loading ? "invisible" : "transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none"} key={loading ? "sample" : "real"}>
        {loading ? sample : children}
      </div>
      {loading && drawn && (
        <div aria-hidden="true">
          {shapes.map((shape, i) => (
            <i
              key={i}
              className="absolute animate-pulse bg-[#D5E6B8] motion-reduce:animate-none"
              style={{
                left: shape.x,
                top: shape.y,
                width: shape.width,
                height: shape.height,
                animationDelay: `${Math.round(shape.x * 0.4 + shape.y * 0.8)}ms`,
                animationDuration: "1.6s",
                // Joints turn a bar into a row of tiles. Large shapes get larger tiles.
                backgroundImage: "linear-gradient(90deg, #fff 2px, #0000 2px), linear-gradient(#fff 2px, #0000 2px)",
                backgroundSize: shape.height > 60 ? "40px 40px" : `${Math.max(8, shape.height)}px ${Math.max(8, shape.height)}px`,
                backgroundPosition: "-2px -2px",
              }}
            />
          ))}
        </div>
      )}
      <span role="status" className="sr-only">
        {loading && drawn ? label : ""}
      </span>
    </div>
  );
}

const ORDER: OrderCard = {
  room: "Veranda floor",
  pattern: "Melati",
  about: "Green ground with a peony flower, laid straight, with a plain border along the wall. The first two rows are cut to fit the old doorstep.",
  facts: [["Tiles", "330"], ["Area", "12 m²"], ["Grout", "White"]],
  steps: ["Pressed on Monday", "Curing in water until Friday", "Delivery the week after"],
};
const SPEEDS = [
  ["Quick", 120],
  ["Slow", 2400],
  ["Stuck", 60_000],
] as const;

function Card({ order }: { order: OrderCard }) {
  return (
    <article className="grid gap-x-7 gap-y-5 @2xl:grid-cols-[230px_1fr]">
      <svg viewBox="0 0 80 80" className="block w-full max-@2xl:h-40" preserveAspectRatio="xMidYMid slice" role="img" aria-label={order.pattern}>
        {[[0, 0], [40, 0], [0, 40], [40, 40]].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path d="M0 0H39.4V39.4H0Z" fill="#14523F" />
            <path d="M0 0H11A11 11 0 0 1 0 11ZM39.4 0V11A11 11 0 0 1 28.4 0ZM39.4 39.4H28.4A11 11 0 0 1 39.4 28.4ZM0 39.4V28.4A11 11 0 0 1 11 39.4Z" fill="#D5E6B8" />
            <path d="M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z" fill="#F4A3B5" />
          </g>
        ))}
      </svg>
      <div>
        <h2 className="text-[clamp(28px,6cqw,40px)] leading-[1.08] font-bold tracking-[-0.015em]">{order.room}</h2>
        <p className="mt-2 max-w-[46ch] text-[18px] leading-[1.45]">{order.about}</p>
        <dl className="mt-4 flex gap-8">
          {order.facts.map(([name, value]) => (
            <div key={name}>
              <dt className="text-[16px] leading-5">{name}</dt>
              <dd className="text-[24px] leading-8 font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ol className="grid gap-0.5 text-[18px] leading-6 @2xl:col-span-2 @2xl:grid-cols-3">
        {order.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3 py-1">
            <span data-solid className="grid size-8 shrink-0 place-items-center bg-[#F4A3B5] font-semibold">
              {i + 1}
            </span>
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function TegelSkeleton({ order = ORDER, load }: TegelSkeletonProps) {
  const [shown, setShown] = useState<OrderCard | null>(null);
  const [failed, setFailed] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [moved, setMoved] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const before = useRef(0);
  const turn = useRef(0);

  const fetchOrder = useCallback(
    async (pace: number) => {
      const mine = ++turn.current;
      // After eight seconds people should know that something is wrong, and what they can do.
      const limit = setTimeout(() => {
        if (turn.current !== mine) return;
        turn.current++;
        setFailed(true);
      }, 8000);
      const result = await (load ? load() : new Promise<OrderCard>((resolve) => setTimeout(() => resolve(order), SPEEDS[pace][1])));
      clearTimeout(limit);
      if (turn.current !== mine) return;
      before.current = frame.current?.offsetHeight ?? 0;
      setShown(result);
    },
    [load, order],
  );
  const start = (pace: number) => {
    setShown(null);
    setFailed(false);
    setMoved(null);
    void fetchOrder(pace);
  };
  useEffect(() => {
    const counter = turn;
    void fetchOrder(1);
    return () => {
      counter.current++;
    };
  }, [fetchOrder]);
  useLayoutEffect(() => {
    if (shown) setMoved(Math.round(frame.current!.offsetHeight - before.current));
  }, [shown]);

  return (
    <section style={TYPE} className="@container w-full bg-[#F4A3B5] text-[#10241D]">
      <div className="p-5 @2xl:p-8">
        <div ref={frame} className="relative bg-white p-5 @2xl:p-7">
          <Skeleton loading={!shown} sample={<Card order={order} />} label="Loading the order">
            {shown && <Card order={shown} />}
          </Skeleton>
          {failed && (
            <div role="alert" className="absolute inset-0 grid content-center justify-items-start gap-4 bg-white p-7">
              <p className="max-w-[30ch] text-[28px] leading-[1.15] font-bold">The workshop is not answering.</p>
              <button type="button" onClick={() => {
                setSpeed(1);
                start(1);
              }} className={`h-13 bg-[#14523F] px-5 text-[19px] font-semibold text-white hover:bg-[#10241D] ${FOCUS}`}>
                Try again
              </button>
            </div>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <fieldset className="flex gap-0.5">
            <legend className="sr-only">Load again with a connection that is</legend>
            {SPEEDS.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={i === speed}
                onClick={() => {
                  setSpeed(i);
                  start(i);
                }}
                className={`h-12 px-5 text-[18px] font-semibold ${i === speed ? "bg-[#14523F] text-white" : "bg-white hover:bg-[#D5E6B8]"} ${FOCUS}`}
              >
                {name}
              </button>
            ))}
          </fieldset>
          <p role="status" className="text-[18px] leading-6 tabular-nums">
            {failed ? "Gave up after 8 seconds" : moved === null ? "Loading again" : `Loaded. The page moved by ${moved} px.`}
          </p>
        </div>
      </div>
    </section>
  );
}
