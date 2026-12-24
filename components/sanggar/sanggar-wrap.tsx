// Sanggar Wrap: an article that flows around an object while you drag it. Every line is measured, split
// around the outline and justified again on each move, across one, two or three columns.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type SanggarWrapProps = { title?: string; paragraphs?: string[]; object?: ObjectName; size?: number };
export type ObjectName = "Gong" | "Jar" | "Leaf";

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const PARAGRAPHS = [
  "A great gong starts as a disc of bronze small enough to carry under one arm. It leaves the fire soft and orange, and a ring of smiths swing their hammers in turn, each blow landing where the last one left off. Nobody counts aloud. The rhythm does the counting.",
  "The disc thins and spreads. After every few rounds it cools, stiffens and has to go back into the coals. The edge is folded down to make a deep rim, and the middle is pushed out into a boss, the round knob where the beater will land. By now the metal is wider than the person turning it.",
  "Then comes the slow part. The gong is cold, black and nearly silent. The tuner taps the face, listens, and taps again somewhere else. A little hammering near the boss lifts the note. A little near the rim lets it fall. Too much either way and the bronze cracks, and weeks of work go back into the crucible.",
  "What the tuner wants is a wave. A good gong does not hold one steady note. It swells and fades several times before it dies, as if it were breathing, because two notes that almost agree are sounding at once. Players will talk about that wave the way others talk about a voice.",
  "When it is right, everybody in the yard knows before the tuner says so. The hammers stop. The gong is hung from its frame, and somebody plays it once, softly, and lets it finish.",
];

type Point = [x: number, y: number];
const around = (count: number, at: (turn: number) => Point) => Array.from({ length: count }, (_, i) => at((i / count) * Math.PI * 2));
const JAR = [[0, -100], [36, -100], [40, -92], [30, -78], [34, -62], [66, -38], [84, -4], [82, 34], [62, 72], [44, 96], [40, 100], [0, 100]];
/** Outlines on a 200 by 200 square, centred on zero. The text follows these, not a box. */
const OUTLINES: Record<ObjectName, Point[]> = {
  Gong: around(48, (t) => [Math.cos(t) * 100, Math.sin(t) * 100]),
  Jar: [...JAR, ...JAR.slice(1, -1).reverse().map(([x, y]) => [-x, y])] as Point[],
  Leaf: around(48, (t) => {
    const [x, y] = [Math.cos(t) * 118, Math.sin(t) * 44 * (1 - 0.28 * Math.cos(t))];
    return [x * 0.77 - y * 0.64, x * 0.64 + y * 0.77];
  }),
};

/** The widest stretch the outline covers between two heights, or null when it is not there. */
function covered(outline: Point[], top: number, bottom: number): Point | null {
  let left = Infinity;
  let right = -Infinity;
  outline.forEach(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length];
    if (Math.max(ay, by) < top || Math.min(ay, by) > bottom) return;
    for (const y of [Math.min(bottom, Math.max(top, ay)), Math.min(bottom, Math.max(top, by))]) {
      const x = ay === by ? ax : ax + ((bx - ax) * (y - ay)) / (by - ay);
      left = Math.min(left, x, ay === by ? bx : x);
      right = Math.max(right, x, ay === by ? bx : x);
    }
  });
  return left < right ? [left, right] : null;
}

const LEADING = 28;
const GUTTER = 40;
const MARGIN = 18;
const NARROWEST = 96;
type Word = { text: string; wide: number; start: boolean; end: boolean };
type Line = { text: string; x: number; y: number; stretch: number };

function flow(words: Word[], space: number, width: number, columns: number, height: number, outline: Point[]) {
  const column = (width - GUTTER * (columns - 1)) / columns;
  const lines: Line[] = [];
  let next = 0;
  for (let c = 0; c < columns; c++) {
    const [from, to] = [c * (column + GUTTER), c * (column + GUTTER) + column];
    for (let y = 0; y + LEADING <= height && next < words.length; y += LEADING) {
      const gap = covered(outline, y - 4, y + LEADING - 4);
      const slots = gap ? [[from, Math.min(to, gap[0] - MARGIN)], [Math.max(from, gap[1] + MARGIN), to]] : [[from, to]];
      for (const [left, right] of slots) {
        if (right - left < (gap ? NARROWEST : 1) || next >= words.length) continue;
        const indent = words[next].start && next > 0 ? 24 : 0;
        let used = indent;
        const taken: Word[] = [];
        while (next < words.length) {
          const word = words[next];
          const wide = word.wide + (taken.length ? space : 0);
          if (used + wide > right - left || (taken.length && word.start)) break;
          used += wide;
          taken.push(word);
          next++;
        }
        if (!taken.length) continue;
        const last = taken[taken.length - 1].end;
        const slack = (right - left - used) / Math.max(1, taken.length - 1);
        lines.push({ text: taken.map((word) => word.text).join(" "), x: left + indent, y, stretch: last || slack > space * 3 ? 0 : slack });
      }
    }
  }
  return { lines, left: words.length - next };
}

function Picture({ name }: { name: ObjectName }) {
  if (name === "Gong")
    return (
      <>
        <circle r="100" className="fill-[#8A4A18]" />
        <circle r="94" className="fill-[#F4A91F]" />
        <circle r="70" className="fill-none stroke-[#8A4A18] [stroke-width:2.5]" />
        <circle r="62" className="fill-[#DB8F12]" />
        <path d="M-58-58A82 82 0 0 1 18-80" className="fill-none stroke-[#FFDD93] [stroke-width:7]" strokeLinecap="round" />
        <circle r="27" className="fill-[#8A4A18]" />
        <circle cy="-2" r="23" className="fill-[#FFCB62]" />
      </>
    );
  if (name === "Jar")
    return (
      <>
        <path d={`M${OUTLINES.Jar.map((point) => point.join(" ")).join("L")}Z`} className="fill-[#B8281F] stroke-[#B8281F] [stroke-width:3]" strokeLinejoin="round" />
        <path d="M-66-38H66M-84-6H84M-83 26H83" className="stroke-[#F4A91F] [stroke-width:4]" />
        <path d="M-80 10 -64-0 -48 20 -32 0 -16 20 0 0 16 20 32 0 48 20 64 0 80 10" className="fill-none stroke-[#F7FBF8] [stroke-width:4.5]" strokeLinejoin="round" />
        <ellipse cy="-99" rx="36" ry="6" className="fill-[#5F100B]" />
      </>
    );
  return (
    <>
      <path d={`M${OUTLINES.Leaf.map((point) => point.map((v) => v.toFixed(1)).join(" ")).join("L")}Z`} className="fill-[#2F7F73]" />
      <g className="stroke-[#8FCFC0] [stroke-width:3]" strokeLinecap="round">
        <path d="M-90-75 86 72" className="[stroke-width:5]" />
        <path d="M-52-43-60-64M-52-43-74-32M-20-17-22-52M-20-17-56 2M12 10 18-32M12 10-28 30M44 37 60 6M44 37 6 60" />
      </g>
    </>
  );
}

export default function SanggarWrap({ title = "How a gong finds its voice", paragraphs = PARAGRAPHS, object = "Gong", size = 250 }: SanggarWrapProps) {
  const page = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [ready, setReady] = useState(0);
  const [shape, setShape] = useState<ObjectName>(object);
  const [scale, setScale] = useState(size);
  const [place, setPlace] = useState<Point>([0.5, 0.42]);
  const grab = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const glide = useRef(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(page.current!);
    // Measure again once the real font is in.
    let mounted = true;
    void document.fonts.load("17px 'Atkinson Hyperlegible Next'").then(() => mounted && setReady((n) => n + 1));
    return () => {
      mounted = false;
      observer.disconnect();
      cancelAnimationFrame(glide.current);
    };
  }, []);

  const { words, space } = useMemo(() => {
    void ready;
    const pen = document.createElement("canvas").getContext("2d")!;
    pen.font = `17px ${TEXT}`;
    return {
      space: pen.measureText(" ").width,
      words: paragraphs.flatMap((paragraph) =>
        paragraph.split(/\s+/).map((text, i, all): Word => ({ text, wide: pen.measureText(text).width, start: i === 0, end: i === all.length - 1 })),
      ),
    };
  }, [paragraphs, ready]);

  const columns = width >= 900 ? 3 : width >= 580 ? 2 : 1;
  const across = Math.min(scale, width * 0.62);
  const outlineAt = (x: number, y: number) => OUTLINES[shape].map(([px, py]): Point => [x + (px * across) / 200, y + (py * across) / 200]);

  // The page is tall enough for the worst spot, so it does not jump while you drag.
  const height = useMemo(() => {
    if (!width) return 0;
    let low = 200;
    let high = 6000;
    while (high - low > LEADING) {
      const middle = (low + high) / 2;
      const fits = [0.18, 0.5, 0.82].every((x) => {
        const outline = OUTLINES[shape].map(([px, py]): Point => [x * width + (px * across) / 200, middle * 0.45 + (py * across) / 200]);
        return flow(words, space, width, columns, middle, outline).left === 0;
      });
      if (fits) high = middle;
      else low = middle;
    }
    return Math.ceil(high / LEADING) * LEADING + LEADING;
  }, [words, space, width, columns, shape, across]);

  const centre: Point = [place[0] * width, place[1] * height];
  const outline = outlineAt(...centre);
  // The shortest columns that still hold every word, so they end level.
  let level = height;
  while (width && level > LEADING * 4 && !flow(words, space, width, columns, level - LEADING, outline).left) level -= LEADING;
  const { lines } = width ? flow(words, space, width, columns, level, outline) : { lines: [] };

  const shift = (dx: number, dy: number) => setPlace(([x, y]) => [Math.min(1, Math.max(0, x + dx / width)), Math.min(1, Math.max(0, y + dy / height))]);
  const start = (event: PointerEvent<HTMLElement>) => {
    cancelAnimationFrame(glide.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { x: event.clientX, y: event.clientY, vx: 0, vy: 0 };
  };
  const drag = (event: PointerEvent<HTMLElement>) => {
    const held = grab.current;
    if (!held) return;
    const [dx, dy] = [event.clientX - held.x, event.clientY - held.y];
    shift(dx, dy);
    grab.current = { x: event.clientX, y: event.clientY, vx: held.vx * 0.6 + dx * 0.4, vy: held.vy * 0.6 + dy * 0.4 };
  };
  const release = () => {
    const held = grab.current;
    grab.current = null;
    if (!held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let { vx, vy } = held;
    const tick = () => {
      vx *= 0.93;
      vy *= 0.93;
      shift(vx, vy);
      if (Math.hypot(vx, vy) > 0.25) glide.current = requestAnimationFrame(tick);
    };
    glide.current = requestAnimationFrame(tick);
  };
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowUp: [0, -16], ArrowDown: [0, 16], ArrowLeft: [-16, 0], ArrowRight: [16, 0] }[event.key];
    if (!step) return;
    event.preventDefault();
    shift(step[0], step[1]);
  };

  return (
    <section className="@container bg-[#F7FBF8] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto max-w-[1180px] px-4 py-7 @md:px-8 @4xl:px-12 @4xl:py-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 @3xl:flex-nowrap">
          <h2 style={{ fontFamily: DISPLAY }} className="max-w-[11.5ch] text-[clamp(38px,10cqw,84px)] leading-[0.98] text-balance">{title}</h2>
          <div className="shrink-0">
            <div role="group" aria-label="Object on the page" className="flex gap-x-5">
              {(Object.keys(OUTLINES) as ObjectName[]).map((name) => (
                <button key={name} type="button" aria-pressed={name === shape} onClick={() => setShape(name)} className={`min-h-11 min-w-8 cursor-pointer text-left text-[17px] decoration-[3px] underline-offset-8 hover:underline ${FOCUS} ${name === shape ? "font-bold underline" : ""}`}>
                  {name}
                </button>
              ))}
            </div>
            <label className="flex min-h-11 items-center gap-3 text-[17px]">
              Size
              <input type="range" min={120} max={420} value={scale} onChange={(event) => setScale(event.target.valueAsNumber)} className="h-11 w-40 cursor-pointer accent-[#2A140C]" />
            </label>
          </div>
        </div>

        <div ref={page} className="relative mt-7 @4xl:mt-10" style={{ height }}>
          <div className="sr-only">{paragraphs.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}</div>
          <div aria-hidden="true">
            {lines.map(({ text, x, y, stretch }) => (
              <span key={`${y}-${Math.round(x)}`} className="absolute top-0 left-0 text-[17px] whitespace-nowrap" style={{ transform: `translate(${x}px, ${y}px)`, wordSpacing: stretch, lineHeight: LEADING + "px" }}>{text}</span>
            ))}
          </div>
          {width > 0 && (
            <button
              type="button"
              aria-label={`${shape}. Drag it, or move it with the arrow keys. The text flows around it.`}
              onPointerDown={start}
              onPointerMove={drag}
              onPointerUp={release}
              onPointerCancel={release}
              onKeyDown={keys}
              style={{ width: across, height: across, transform: `translate(${centre[0] - across / 2}px, ${centre[1] - across / 2}px)` }}
              className={`absolute top-0 left-0 cursor-grab touch-none rounded-full active:cursor-grabbing ${FOCUS}`}
            >
              <svg viewBox="-100 -100 200 200" className="size-full overflow-visible" aria-hidden="true"><Picture name={shape} /></svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
