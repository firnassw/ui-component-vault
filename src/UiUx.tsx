import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import SiteShell from "./SiteShell";
import "./uiux.css";

type Point = { x: number; y: number };
type Box = Point & { w: number; h: number };

const names = ["Layar 1", "Layar 2", "Layar 3"];
const home: Point[] = names.map(() => ({ x: 0, y: 0 }));
const sides: Point[] = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];

const anchor = (box: Box, side: Point, gap: number): Point => ({
  x: box.x + box.w / 2 + side.x * (box.w / 2 + gap),
  y: box.y + box.h / 2 + side.y * (box.h / 2 + gap),
});

/** Picks the pair of edges that is close, faces the right way, and keeps the arrow clear of the third screen. */
function connect(from: Box, to: Box, other: Box) {
  let best = { cost: Infinity, line: "", head: "", start: { x: 0, y: 0 } };
  for (const out of sides) for (const into of sides) {
    const a = anchor(from, out, 9), b = anchor(to, into, 8);
    const dx = b.x - a.x, dy = b.y - a.y, distance = Math.hypot(dx, dy);
    const pull = Math.min(130, distance * .5);
    const c = { x: a.x + out.x * pull, y: a.y + out.y * pull }, d = { x: b.x + into.x * pull, y: b.y + into.y * pull };
    const blocked = [.2, .35, .5, .65, .8].some(t => {
      const at = (k: "x" | "y") => (1 - t) ** 3 * a[k] + 3 * t * (1 - t) ** 2 * c[k] + 3 * t * t * (1 - t) * d[k] + t ** 3 * b[k];
      return at("x") > other.x - 6 && at("x") < other.x + other.w + 6 && at("y") > other.y - 6 && at("y") < other.y + other.h + 6;
    });
    const cost = 3 * distance - (dx * out.x + dy * out.y) + (dx * into.x + dy * into.y) + (blocked ? 2000 : 0);
    if (cost >= best.cost) continue;
    best = {
      cost, start: a,
      line: `M${a.x} ${a.y}C${c.x} ${c.y} ${d.x} ${d.y} ${b.x} ${b.y}`,
      head: `M${b.x + into.x * 9 + into.y * 7} ${b.y + into.y * 9 + into.x * 7}L${b.x} ${b.y}L${b.x + into.x * 9 - into.y * 7} ${b.y + into.y * 9 - into.x * 7}`,
    };
  }
  return best;
}

function Canvas() {
  const stage = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const wires = useRef<(SVGGElement | null)[]>([]);
  const drag = useRef<{ index: number; pointer: Point; from: Point } | null>(null);
  const [offsets, setOffsets] = useState(home);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  // Keeps a frame and its name tag inside the canvas.
  function clamp(index: number, { x, y }: Point): Point {
    const el = frames.current[index]!, area = stage.current!;
    const fit = (value: number, low: number, high: number) => Math.round(Math.max(low, Math.min(high, value)));
    return {
      x: fit(x, 10 - el.offsetLeft, area.clientWidth - 10 - el.offsetWidth - el.offsetLeft),
      y: fit(y, 34 - el.offsetTop, area.clientHeight - 10 - el.offsetHeight - el.offsetTop),
    };
  }
  const move = (index: number, to: Point) =>
    setOffsets(all => all.map((old, i) => (i === index ? clamp(index, to) : old)));

  useLayoutEffect(() => {
    const boxes = frames.current.map((el, i) => ({
      x: el!.offsetLeft + offsets[i].x, y: el!.offsetTop + offsets[i].y, w: el!.offsetWidth, h: el!.offsetHeight,
    }));
    wires.current.forEach((wire, i) => {
      const { line, head, start } = connect(boxes[i], boxes[i + 1], boxes[i ? 0 : 2]);
      const [path, tip, dot] = wire!.children;
      path.setAttribute("d", line);
      tip.setAttribute("d", head);
      dot.setAttribute("cx", String(start.x));
      dot.setAttribute("cy", String(start.y));
    });
  }, [offsets]);

  useEffect(() => {
    const observer = new ResizeObserver(() =>
      setOffsets(all => all.map((old, i) => (old.x || old.y ? clamp(i, old) : { ...old }))));
    observer.observe(stage.current!);
    frames.current.forEach(el => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  const frame = (index: number, label: string) => ({
    ref: (el: HTMLDivElement | null) => { frames.current[index] = el; },
    className: "uiux-frame",
    role: "group",
    tabIndex: 0,
    "aria-label": names[index] + ": " + label + ". Geser dengan tombol panah.",
    "data-active": active === index,
    "data-held": held && active === index,
    style: { translate: `${offsets[index].x}px ${offsets[index].y}px` },
    onFocus: () => setActive(index),
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      if (event.button || (event.target as Element).closest("a")) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { index, pointer: { x: event.clientX, y: event.clientY }, from: offsets[index] };
      setActive(index);
      setHeld(true);
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const now = drag.current;
      if (now?.index !== index) return;
      move(index, { x: now.from.x + event.clientX - now.pointer.x, y: now.from.y + event.clientY - now.pointer.y });
    },
    // The browser took over the touch to scroll the page: undo the nudge.
    onPointerCancel: () => { if (drag.current) move(index, drag.current.from); },
    onLostPointerCapture: () => { drag.current = null; setHeld(false); },
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      const step = event.shiftKey ? 40 : 10;
      const way = { ArrowRight: [step, 0], ArrowLeft: [-step, 0], ArrowDown: [0, step], ArrowUp: [0, -step] }[event.key];
      if (!way) return;
      event.preventDefault();
      move(index, { x: offsets[index].x + way[0], y: offsets[index].y + way[1] });
    },
  });
  const tag = (index: number) => (
    <span className="uiux-tag" aria-hidden="true">
      {names[index]}
      {(offsets[index].x !== 0 || offsets[index].y !== 0) && <span>{offsets[index].x}, {offsets[index].y}</span>}
    </span>
  );

  return (
    <>
      <div ref={stage} className="uiux-stage vault-dots">
        <svg aria-hidden="true">
          {[0, 1].map(i => (
            <g key={i} ref={el => { wires.current[i] = el; }}>
              <path pathLength={1}/><path/><circle r={5}/>
            </g>
          ))}
        </svg>
        <div {...frame(0, "UI")}>{tag(0)}<div className="uiux-word" aria-hidden="true"><span>U</span><span>I</span></div></div>
        <div {...frame(1, "UX")}>{tag(1)}<div className="uiux-word" aria-hidden="true"><em>U</em><em>X</em></div></div>
        <div {...frame(2, "isi halaman")}>
          {tag(2)}
          <h2>Belum ada aplikasi di sini</h2>
          <p>Sambil menunggu, lihat komponen yang sudah tersedia.</p>
          <a href="/library">Lihat komponen <ArrowRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
      <div className="uiux-hint">
        <p>Geser layarnya dengan kursor, jari, atau tombol panah.</p>
        <button className="vault-tool" disabled={offsets.every(({ x, y }) => !x && !y)} onClick={() => setOffsets(home)}>
          <RotateCcw size={15} aria-hidden="true"/>Rapikan
        </button>
      </div>
    </>
  );
}

export default function UiUx() {
  return (
    <SiteShell>
      <main className="home-wrap uiux">
        <div className="uiux-head">
          <p className="home-kicker">Aplikasi mobile · Alur · Layar</p>
          <p>UI/UX aplikasi mobile dari pembuat Vault.</p>
        </div>
        <h1 className="sr-only">UI/UX aplikasi mobile</h1>
        <Canvas/>
      </main>
    </SiteShell>
  );
}
