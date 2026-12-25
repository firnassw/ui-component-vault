// Sanggar Kite: a kite on a real line. Lift, drag and gravity act on the kite, the line is a chain of points,
// and too much wind snaps it. Drag the flyer to pull. Forces are in newtons, heights in metres.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type SanggarKiteProps = { wind?: number; line?: number; strength?: number; onSnap?: (height: number) => void };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const VIEW = 78; // Metres of sky from the ground to the top of the picture.
const NODES = 26;
const TAIL = 15;
const KITE_MASS = 0.3;
type Vec = { x: number; y: number; px: number; py: number };
const vec = (x: number, y: number): Vec => ({ x, y, px: x, py: y });

class Sky {
  line: Vec[] = [];
  tails: Vec[][] = [];
  hand = { x: 16, y: 3 };
  wide = 140;
  wind = 7;
  length = 60;
  strength = 110;
  time = 0;
  gust = 1; // How far the wind is above or below its average right now.
  aloft = 0;
  drift = { x: 0, y: 0 }; // The kite's own speed, smoothed.
  pull = 0;
  strain = 0;
  snapped = false;
  streaks = Array.from({ length: 9 }, (_, i) => ({ x: (i * 37) % 140, y: 18 + ((i * 23) % 52) }));

  launch(length: number) {
    this.length = length;
    this.snapped = false;
    this.strain = this.aloft = this.pull = 0;
    this.drift = { x: 0, y: 0 };
    const reach = [0.52, 0.8];
    this.line = Array.from({ length: NODES }, (_, i) => vec(this.hand.x + (reach[0] * length * i) / (NODES - 1), this.hand.y + (reach[1] * length * i) / (NODES - 1)));
    const { x, y } = this.kite;
    this.tails = [-1, 1].map(() => Array.from({ length: TAIL }, (_, i) => vec(x + i * 0.9, y - 5 - i * 0.7)));
  }
  get kite() {
    return this.line[NODES - 1];
  }
  windAt(height: number) {
    return this.wind * (Math.max(1, height) / 20) ** 0.16 * this.gust;
  }
  /** Moves everything on by one step and reports whether the line has just snapped. */
  step(dt: number) {
    this.time += dt;
    this.aloft += dt;
    this.gust = 1 + 0.14 * Math.sin(this.time * 0.8) + 0.09 * Math.sin(this.time * 2.1 + 1.3) + 0.05 * Math.sin(this.time * 4.7);
    const { kite, line, drift } = this;
    const move = (point: Vec, ax: number, ay: number, drag: number) => {
      const [vx, vy] = [(point.x - point.px) * drag, (point.y - point.py) * drag];
      [point.px, point.py] = [point.x, point.y];
      point.x += vx + ax * dt * dt;
      point.y += vy + ay * dt * dt;
    };
    const air = this.windAt(kite.y);
    drift.x += ((kite.x - kite.px) / dt - drift.x) * 0.12;
    drift.y += ((kite.y - kite.py) / dt - drift.y) * 0.12;
    const wx = air - drift.x;
    const wy = -drift.y;
    const speed = Math.hypot(wx, wy);
    const push = 0.6 * speed; // Half the air density times one square metre of kite, times speed.
    // Only a tight line holds the kite at an angle to the wind. Slack or cut, it flutters.
    const tight = this.snapped ? 0 : Math.min(1, Math.max(0, Math.hypot(kite.x - this.hand.x, kite.y - this.hand.y) / this.length - 0.86) / 0.1);
    const lift = 1.05 * tight + (1 - tight) * 0.25 * Math.sin(this.time * 7);
    const drag = 0.42 * tight + (1 - tight) * 0.75;
    const fx = push * (drag * wx - lift * wy);
    const fy = push * (drag * wy + lift * wx) - KITE_MASS * 9.8;
    const [lx, ly] = [kite.x - line[NODES - 2].x, kite.y - line[NODES - 2].y];
    const along = Math.max(0, (fx * lx + fy * ly) / (Math.hypot(lx, ly) || 1));
    this.pull += ((this.snapped ? 0 : along) - this.pull) * 0.06;

    move(kite, fx / KITE_MASS, fy / KITE_MASS, 0.9985);
    for (let i = 1; i < NODES - 1; i++) move(line[i], (this.windAt(line[i].y) - (line[i].x - line[i].px) / dt) * 0.5, -5, 0.995);
    const rest = this.length / (NODES - 1);
    for (let pass = 0; pass < 34; pass++) {
      Object.assign(line[0], this.hand);
      for (let i = 0; i < NODES - 1 - (this.snapped ? 1 : 0); i++) {
        const a = line[i];
        const b = line[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const length = Math.sqrt(dx * dx + dy * dy) || 1e-6;
        if (length <= rest) continue; // A line can pull but it cannot push.
        const heavy = i === NODES - 2 ? 0.08 : 0.5; // The kite outweighs a bit of string.
        const share = (length - rest) / length;
        if (i > 0) {
          a.x += dx * share * (1 - heavy);
          a.y += dy * share * (1 - heavy);
        }
        b.x -= dx * share * (i > 0 ? heavy : 1);
        b.y -= dy * share * (i > 0 ? heavy : 1);
      }
    }
    for (const point of line) if (point.y < 0.6) Object.assign(point, { y: 0.6, px: point.x });

    const lean = this.lean();
    this.tails.forEach((tail, side) => {
      const root = this.corner(lean, side ? 0.7 : -0.7, -4.6);
      Object.assign(tail[0], root);
      for (let i = 1; i < TAIL; i++) move(tail[i], (this.windAt(tail[i].y) - (tail[i].x - tail[i].px) / dt) * 2.6 + 9 * Math.sin(this.time * 6 - i * 0.7 + side), -7, 0.985);
      for (let pass = 0; pass < 8; pass++)
        for (let i = 0; i < TAIL - 1; i++) {
          const a = tail[i];
          const b = tail[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const length = Math.sqrt(dx * dx + dy * dy);
          const share = (length - 0.95) / (length || 1);
          if (i) {
            a.x += dx * share * 0.5;
            a.y += dy * share * 0.5;
          }
          b.x -= dx * share * (i ? 0.5 : 1);
          b.y -= dy * share * (i ? 0.5 : 1);
        }
    });
    for (const streak of this.streaks) {
      streak.x += this.windAt(streak.y) * dt * 2.2;
      if (streak.x > this.wide + 12) Object.assign(streak, { x: -14, y: 16 + ((streak.y * 7.3) % 54) });
    }
    this.strain = this.pull > this.strength && this.aloft > 4 ? this.strain + dt : Math.max(0, this.strain - dt);
    if (this.snapped || this.strain < 0.35) return false;
    return (this.snapped = true);
  }
  /** How far the kite tips away from upright, in radians. */
  lean() {
    const { kite, line } = this;
    if (this.snapped) return this.time * 2.4;
    return Math.atan2(kite.x - line[NODES - 3].x, kite.y - line[NODES - 3].y) - 0.95 + 0.05 * Math.sin(this.time * 3);
  }
  corner(lean: number, x: number, y: number) {
    return { x: this.kite.x + x * Math.cos(lean) + y * Math.sin(lean), y: this.kite.y - x * Math.sin(lean) + y * Math.cos(lean) };
  }

  draw(c: CanvasRenderingContext2D, width: number, height: number) {
    const m = height / VIEW;
    this.wide = width / m;
    c.setTransform(m, 0, 0, -m, 0, height);
    c.fillStyle = "#8FCFC0";
    c.fillRect(0, 0, this.wide, VIEW);
    c.lineCap = c.lineJoin = "round";
    c.fillStyle = "#F7FBF8";
    c.beginPath();
    c.arc(this.wide * 0.6, 44, 7.5, 0, 7);
    c.fill();
    const hill = (tone: string, base: number, tall: number, stretch: number, shift: number) => {
      c.fillStyle = tone;
      c.beginPath();
      c.moveTo(0, 0);
      for (let x = 0; x <= this.wide + 3; x += 3) c.lineTo(x, base + tall * (Math.sin(x / stretch + shift) * 0.6 + Math.sin(x / (stretch * 0.43) + shift * 2) * 0.4));
      c.lineTo(this.wide + 3, 0);
      c.fill();
    };
    hill("#76BDAE", 19, 7, 23, 0.6);
    hill("#55A494", 11, 4, 15, 2.4);
    // Rice terraces: each ridge is a line that follows the slope below it.
    hill("#2F7F73", 5.5, 1.2, 19, 1.1);
    c.strokeStyle = "#55A494";
    c.lineWidth = 0.35;
    for (let ridge = 0; ridge < 4; ridge++) {
      c.beginPath();
      for (let x = 0; x <= this.wide + 3; x += 3) c.lineTo(x, 4.2 - ridge * 1.15 + 0.7 * Math.sin(x / (12 + ridge * 3) + ridge));
      c.stroke();
    }
    c.strokeStyle = "rgba(247,251,248,.75)";
    c.lineWidth = 0.32;
    for (const { x, y } of this.streaks) {
      const long = Math.min(15, this.wind * 1.1);
      if (long < 1) continue;
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + long * 0.3, y + 0.8, x + long * 0.6, y - 0.8, x + long, y);
      c.stroke();
    }
    this.flyer(c);
    c.strokeStyle = "#2A140C";
    c.lineWidth = 0.26;
    c.beginPath();
    (this.snapped ? this.line.slice(0, -1) : this.line).forEach(({ x, y }) => c.lineTo(x, y));
    c.stroke();
    this.paintKite(c);
  }
  flyer(c: CanvasRenderingContext2D) {
    const { x, y } = this.hand;
    c.strokeStyle = "#2A140C";
    c.lineWidth = 1.25;
    c.beginPath();
    c.moveTo(x - 5, 0.3);
    c.lineTo(x - 3.6, 4.4);
    c.lineTo(x - 1.6, 0.3);
    c.stroke();
    c.strokeStyle = "#B8281F";
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(x - 3.6, 5);
    c.lineTo(x - 3.7, 7.4);
    c.stroke();
    c.strokeStyle = "#8A4A18";
    c.lineWidth = 0.95;
    c.beginPath();
    c.moveTo(x - 3.5, 7.4);
    c.lineTo(x - 1.6, Math.min(8, y + 1.4));
    c.lineTo(x, y);
    c.stroke();
    c.fillStyle = "#2A140C";
    c.beginPath();
    c.arc(x - 3.7, 10.1, 1.5, 0, 7);
    c.fill();
  }
  paintKite(c: CanvasRenderingContext2D) {
    const lean = this.lean();
    this.tails.forEach((tail, side) => {
      c.strokeStyle = side ? "#F4A91F" : "#B8281F";
      c.lineWidth = 0.85;
      c.beginPath();
      tail.forEach(({ x, y }) => c.lineTo(x, y));
      c.stroke();
    });
    const shape = (points: number[][], tone: string) => {
      c.fillStyle = tone;
      c.beginPath();
      points.forEach(([x, y]) => {
        const at = this.corner(lean, x, y);
        c.lineTo(at.x, at.y);
      });
      c.closePath();
      c.fill();
    };
    const [top, right, foot, left, middle] = [[0, 5], [5, 1], [0, -6], [-5, 1], [0, 1]];
    shape([top, right, foot, left], "#2A140C");
    const inset = ([x, y]: number[], [ax, ay]: number[]) => [x + (ax - x) * 0.09, y + (ay - y) * 0.09];
    ([[top, right, "#B8281F"], [right, foot, "#F4A91F"], [foot, left, "#B8281F"], [left, top, "#F4A91F"]] as [number[], number[], string][]).forEach(([a, b, tone]) => {
      const centre = [(a[0] + b[0]) / 3, (a[1] + b[1] + 1) / 3];
      shape([inset(a, centre), inset(b, centre), inset(middle, centre)], tone);
    });
    shape([[0, 2.9], [1.9, 1], [0, -1.7], [-1.9, 1]], "#F7FBF8");
    shape([[0, 2], [1, 1], [0, -0.4], [-1, 1]], "#2A140C");
  }
}

export default function SanggarKite({ wind: breeze = 7, line: reel = 62, strength = 110, onSnap }: SanggarKiteProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const sky = useRef<Sky>(null);
  const wake = useRef(() => {});
  const [wind, setWind] = useState(breeze);
  const [line, setLine] = useState(reel);
  const [flying, setFlying] = useState(true);
  const [reading, setReading] = useState({ height: 50, pull: 0, snapped: false });
  const settings = useRef({ wind, line, flying, onSnap });
  const pulling = useRef(false);

  useEffect(() => {
    settings.current = { wind, line, flying, onSnap };
    wake.current();
  });

  useEffect(() => {
    const el = canvas.current!;
    const context = el.getContext("2d")!;
    const air = (sky.current = new Sky());
    air.strength = strength;
    air.wind = settings.current.wind;
    air.launch(settings.current.line);
    for (let i = 0; i < 700; i++) air.step(1 / 120);

    let frame = 0;
    let visible = false;
    let last = 0;
    let told = 0;
    const tell = () => setReading({ height: Math.max(0, air.kite.y), pull: air.pull, snapped: air.snapped });
    const tick = (now: number) => {
      frame = 0;
      const { wind: blow, line: want, flying: go, onSnap: tellSnap } = settings.current;
      air.wind += (blow - air.wind) * 0.05;
      // The harder the kite pulls, the slower it can be reeled in. Letting out is easy.
      const reelIn = 0.08 * Math.max(0, 1 - air.pull / (air.strength * 0.6));
      air.length += Math.max(-reelIn, Math.min(0.12, want - air.length));
      const steps = Math.min(6, Math.round((now - last) / 8.33));
      last = now;
      for (let i = 0; i < steps; i++) if (air.step(1 / 120)) tellSnap?.(air.kite.y);
      air.draw(context, el.width, el.height);
      if (now - told > 120) {
        told = now;
        tell();
      }
      if (visible && go) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (frame || !visible || !settings.current.flying) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      air.draw(context, el.width, el.height);
      tell();
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake.current();
    });
    watch.observe(el);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(() => setFlying(false));
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
    };
  }, [strength]);

  const hold = (x: number, y: number) => {
    if (sky.current) sky.current.hand = { x: Math.min(34, Math.max(6, x)), y: Math.min(12, Math.max(2, y)) };
  };
  const pull = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!pulling.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const metre = box.height / VIEW;
    hold((event.clientX - box.left) / metre, (box.bottom - event.clientY) / metre);
  };
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, 2], ArrowDown: [0, -2] }[event.key];
    if (!step || !sky.current) return;
    event.preventDefault();
    hold(sky.current.hand.x + step[0], sky.current.hand.y + step[1]);
  };

  const tight = reading.pull / strength;
  const status = reading.snapped ? "The line snapped" : reading.height < 4 ? "On the ground" : tight > 0.82 ? "Let out line, now" : tight > 0.62 ? "Pulling hard" : wind < 3.5 ? "Barely up" : "Flying easy";

  return (
    <section className="@container bg-[#2A140C] text-[#F7FBF8]" style={{ fontFamily: TEXT }}>
      <div className="relative bg-[#8FCFC0] @3xl:h-[620px]">
        <div className="pointer-events-none px-4 pt-4 text-[#2A140C] @3xl:absolute @3xl:top-0 @3xl:right-0 @3xl:p-7 @3xl:text-right">
          <p style={{ fontFamily: DISPLAY }} className="text-[clamp(56px,17cqw,120px)] leading-[0.85] tabular-nums">{Math.round(reading.height)}<span className="ml-2 text-[0.36em]">m up</span></p>
          <p role="status" className="mt-3 text-xl font-bold">{status}</p>
        </div>
        <canvas
          ref={canvas}
          tabIndex={0}
          role="application"
          aria-label="Kite over rice terraces. Drag, or use the arrow keys, to move the flyer's hand and pull the line."
          onKeyDown={keys}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pulling.current = true;
            pull(event);
          }}
          onPointerMove={pull}
          onPointerUp={() => (pulling.current = false)}
          onPointerCancel={() => (pulling.current = false)}
          className="block h-[420px] w-full cursor-grab touch-pan-y focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-[#2A140C] @3xl:h-full active:cursor-grabbing"
        />
        {reading.snapped && (
          <button
            type="button"
            onClick={() => {
              const calm = Math.min(wind, 7);
              setWind(calm);
              setFlying(true);
              sky.current!.wind = calm;
              sky.current!.launch(line);
              setReading({ height: sky.current!.kite.y, pull: 0, snapped: false });
            }}
            className={`absolute right-4 bottom-4 min-h-12 cursor-pointer rounded-lg bg-[#2A140C] px-6 text-lg font-bold hover:bg-[#B8281F] active:translate-y-px @md:right-6 @md:bottom-6 ${FOCUS}`}
          >
            Fly another
          </button>
        )}
      </div>

      <div className="grid items-center gap-x-10 gap-y-1 px-4 py-3 @md:px-6 @2xl:grid-cols-2 @5xl:grid-cols-[1fr_1fr_1.1fr_auto]">
        <label className="flex min-h-11 items-center gap-3 text-[17px]">
          Wind
          <input type="range" min={0} max={14} step={0.5} value={wind} onChange={(event) => setWind(event.target.valueAsNumber)} aria-valuetext={`${wind} metres a second`} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#F4A91F]" />
          <span className="w-[62px] text-right tabular-nums">{wind} m/s</span>
        </label>
        <label className="flex min-h-11 items-center gap-3 text-[17px]">
          Line
          <input type="range" min={20} max={76} value={line} onChange={(event) => setLine(event.target.valueAsNumber)} aria-valuetext={`${line} metres`} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#F4A91F]" />
          <span className="w-[62px] text-right tabular-nums">{line} m</span>
        </label>
        <div className="flex min-h-11 items-center gap-3 text-[17px]">
          Pull
          <span role="meter" aria-label="Pull on the line" aria-valuemin={0} aria-valuemax={strength} aria-valuenow={Math.round(Math.min(strength, reading.pull))} className="h-3 flex-1 overflow-hidden rounded-full bg-[#5C3D30]">
            <span className={`block h-full ${tight > 0.82 ? "bg-[#F0644F]" : "bg-[#8FCFC0]"}`} style={{ width: Math.min(100, tight * 100) + "%" }} />
          </span>
          <span className="w-[118px] text-right whitespace-nowrap tabular-nums">{Math.round(reading.pull)} of {strength} N</span>
        </div>
        <button type="button" onClick={() => setFlying(!flying)} className="min-h-11 cursor-pointer justify-self-start text-[17px] font-bold underline decoration-2 underline-offset-4 hover:text-[#F4A91F] focus-visible:outline-3 focus-visible:outline-[#F7FBF8]">
          {flying ? "Pause" : "Go on"}
        </button>
      </div>
    </section>
  );
}
