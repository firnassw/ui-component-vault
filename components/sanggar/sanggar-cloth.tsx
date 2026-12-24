// Sanggar Cloth: a hanging cloth simulated thread by thread. Grab it, let go of a clip, turn up the wind.
// A thousand points move on the CPU, WebGL draws the folds and the shadow on the wall. Sleeps when nothing moves.
import { useEffect, useRef, useState, type PointerEvent } from "react";

export type ClothMotif = "Kawung" | "Parang" | "Lurik" | "Plain";
export type SanggarClothProps = { motif?: ClothMotif; wind?: number; imageUrl?: string };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const COLS = 38;
const ROWS = 28;
const CLIPS = 6;
const WIDTH = 2;
const HEIGHT = 1.42;
const RAIL = 0.78; // Height of the rail in clip space, 1 is the top edge.
const WALL = -0.42;

const VERTEX = `#version 300 es
layout(location=0) in vec3 place; layout(location=1) in vec3 normal; layout(location=2) in vec2 uv;
uniform vec2 scale; uniform float shadow; out vec3 n; out vec2 t;
void main(){
  vec3 p = place;
  if (shadow > .5) p = vec3(p.xy + (p.z - (${WALL.toFixed(2)})) * vec2(.42, -.36), ${WALL.toFixed(2)});
  float w = 1. - p.z * .2;
  gl_Position = vec4(p.x * scale.x, p.y * scale.y + ${RAIL.toFixed(2)} * w, -p.z * .5 * w, w);
  n = normal; t = uv;
}`;
const FRAGMENT = `#version 300 es
precision highp float; in vec3 n; in vec2 t; uniform sampler2D cloth; uniform float shadow; out vec4 color;
void main(){
  if (shadow > .5) { color = vec4(.165, .078, .047, .2); return; }
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.);
  vec3 dye = texture(cloth, t).rgb;
  if (!gl_FrontFacing) dye = mix(dye, vec3(dot(dye, vec3(.33))), .25) * .82;
  float key = pow(max(0., dot(m, normalize(vec3(-.55, .5, .7))) * .5 + .5), 1.7);
  float threads = .965 + .035 * sin(t.x * 900.) * sin(t.y * 640.);
  float edge = pow(1. - abs(m.z), 3.);
  color = vec4(dye * (.26 + .98 * key) * threads + edge * .07, 1.);
}`;

function paintMotif(motif: ClothMotif) {
  const canvas = Object.assign(document.createElement("canvas"), { width: 512, height: 512 });
  const c = canvas.getContext("2d")!;
  const fill = (tone: string) => {
    c.fillStyle = tone;
    c.fillRect(0, 0, 512, 512);
  };
  if (motif === "Kawung") {
    fill("#2A140C");
    for (let i = 0; i <= 4; i++)
      for (let j = 0; j <= 4; j++)
        for (const half of [0, 64])
          for (let turn = 0; turn < 4; turn++) {
            c.save();
            c.translate(i * 128 + half, j * 128 + half);
            c.rotate(Math.PI / 4 + (turn * Math.PI) / 2);
            c.fillStyle = "#F4A91F";
            c.beginPath();
            c.ellipse(45, 0, 38, 23, 0, 0, 7);
            c.fill();
            c.fillStyle = "#F7FBF8";
            c.beginPath();
            c.ellipse(45, 0, 29, 15, 0, 0, 7);
            c.fill();
            c.fillStyle = "#8A4A18";
            for (const x of [36, 54]) {
              c.beginPath();
              c.arc(x, 0, 4.500, 0, 7);
              c.fill();
            }
            c.restore();
          }
  } else if (motif === "Parang") {
    fill("#F7FBF8");
    // Diagonal rows of leaning knots, set so both edges meet.
    for (let row = -4; row < 9; row++)
      for (let i = -1; i < 9; i++) {
        c.save();
        c.translate(i * 64 + row * 128, i * 64);
        c.rotate(Math.PI / 4);
        c.fillStyle = "#B8281F";
        c.beginPath();
        c.moveTo(-44, -26);
        c.bezierCurveTo(-8, -50, 34, -30, 40, 4);
        c.bezierCurveTo(44, 30, 14, 36, 8, 16);
        c.bezierCurveTo(2, -4, -24, -10, -44, -26);
        c.fill();
        c.fillStyle = "#2A140C";
        c.fillRect(-46, 47, 92, 14);
        c.beginPath();
        c.arc(-12, 20, 7, 0, 7);
        c.fill();
        c.restore();
      }
  } else if (motif === "Lurik") {
    fill("#1F6F67");
    [[0, 30, "#2A140C"], [44, 8, "#F4A91F"], [60, 8, "#F4A91F"], [92, 44, "#F7FBF8"], [104, 6, "#B8281F"], [118, 6, "#B8281F"], [160, 16, "#2A140C"], [196, 34, "#B8281F"], [240, 6, "#F7FBF8"]].forEach(([x, wide, tone]) => {
      c.fillStyle = String(tone);
      c.fillRect(Number(x), 0, Number(wide), 512);
      c.fillRect(Number(x) + 256, 0, Number(wide), 512);
    });
  } else fill("#B8281F");
  return canvas;
}

class Cloth {
  place = new Float32Array(COLS * ROWS * 3);
  before = new Float32Array(COLS * ROWS * 3);
  normal = new Float32Array(COLS * ROWS * 3);
  free = new Float32Array(COLS * ROWS).fill(1); // 0 while a clip or a hand holds the point.
  ends: Uint16Array;
  rest: Float32Array; // Squared, so solving a thread needs no square root.
  tight = 0; // How many of the threads are solved on every pass.
  pinned = Array<boolean>(CLIPS).fill(true);
  wind = 0;
  time = 0;
  held: { node: number; x: number; y: number; z: number } | null = null;
  floor = -1.75;

  constructor() {
    const ends: number[] = [];
    const rest: number[] = [];
    // Threads to the neighbours and across the diagonals come first, then threads two apart, which
    // only keep the cloth from creasing and need fewer passes.
    for (const reach of [[[0, 1], [1, 0], [1, 1], [1, -1]], [[0, 2], [2, 0]]]) {
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
          for (const [dr, dc] of reach) {
            if (r + dr >= ROWS || c + dc >= COLS || c + dc < 0) continue;
            ends.push(r * COLS + c, (r + dr) * COLS + c + dc);
            rest.push(((dr * HEIGHT) / (ROWS - 1)) ** 2 + ((dc * WIDTH) / (COLS - 1)) ** 2);
          }
      this.tight ||= rest.length;
    }
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3;
        const u = c / (COLS - 1);
        this.place[i] = this.pinX(u);
        this.place[i + 1] = (-r / (ROWS - 1)) * HEIGHT;
        this.place[i + 2] = Math.sin(u * Math.PI * (CLIPS - 1) * 2) * 0.05;
      }
    this.ends = new Uint16Array(ends);
    this.rest = new Float32Array(rest);
    this.before.set(this.place);
    for (let i = 0; i < 90; i++) this.step(1 / 60);
  }
  /** Clips sit closer together than the cloth is wide, which is what makes it hang in folds. */
  pinX(u: number) {
    return (u - 0.5) * WIDTH * 0.88;
  }
  clipNode(clip: number) {
    return Math.round((clip * (COLS - 1)) / (CLIPS - 1));
  }
  step(dt: number) {
    const { place, before, normal, free, ends, rest } = this;
    this.time += dt;
    const gust = this.wind * (0.6 + 0.4 * Math.sin(this.time * 0.9) + 0.35 * Math.sin(this.time * 2.3 + 1));
    const step = dt * dt;
    let fastest = 0;
    for (let i = 0; i < place.length; i += 3) {
      const x = place[i];
      const y = place[i + 1];
      const z = place[i + 2];
      const push = (normal[i] * 0.35 + normal[i + 2]) * gust * (1.5 + 0.75 * Math.sin(this.time * 3.1 + x * 4 + y * 3));
      const vx = (x - before[i]) * 0.985;
      const vy = (y - before[i + 1]) * 0.985;
      const vz = (z - before[i + 2]) * 0.985;
      fastest = Math.max(fastest, Math.abs(vx), Math.abs(vy), Math.abs(vz));
      before[i] = x;
      before[i + 1] = y;
      before[i + 2] = z;
      place[i] = x + vx + (normal[i] * push + gust * 0.12) * step;
      place[i + 1] = y + vy + (normal[i + 1] * push - 4.4) * step;
      place[i + 2] = z + vz + normal[i + 2] * push * step;
    }
    free.fill(1);
    const lead = (node: number, x: number, y: number, z: number, share: number) => {
      free[node] = 0;
      place[node * 3] += (x - place[node * 3]) * share;
      place[node * 3 + 1] += (y - place[node * 3 + 1]) * share;
      place[node * 3 + 2] += (z - place[node * 3 + 2]) * share;
    };
    for (let clip = 0; clip < CLIPS; clip++) if (this.pinned[clip]) lead(this.clipNode(clip), this.pinX(this.clipNode(clip) / (COLS - 1)), 0, 0, 0.16);
    if (this.held) lead(this.held.node, this.held.x, this.held.y, this.held.z, 0.35);
    for (let pass = 0; pass < 6; pass++)
      for (let link = 0, end = pass % 3 ? this.tight : rest.length; link < end; link++) {
        const a = ends[link * 2];
        const b = ends[link * 2 + 1];
        const share = free[a] + free[b];
        if (!share) continue;
        const i = a * 3;
        const j = b * 3;
        const dx = place[j] - place[i];
        const dy = place[j + 1] - place[i + 1];
        const dz = place[j + 2] - place[i + 2];
        const pull = (1 - (2 * rest[link]) / (dx * dx + dy * dy + dz * dz + rest[link])) / share;
        const pa = pull * free[a];
        const pb = pull * free[b];
        place[i] += dx * pa;
        place[i + 1] += dy * pa;
        place[i + 2] += dz * pa;
        place[j] -= dx * pb;
        place[j + 1] -= dy * pb;
        place[j + 2] -= dz * pb;
      }
    for (let i = 0; i < place.length; i += 3) {
      if (place[i + 1] < this.floor) {
        place[i + 1] = this.floor;
        before[i] = place[i];
        before[i + 2] = place[i + 2];
      }
      if (place[i + 2] < WALL + 0.03) place[i + 2] = WALL + 0.03;
    }
    this.shade();
    return fastest;
  }
  shade() {
    const { place, normal } = this;
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const left = (r * COLS + Math.max(0, c - 1)) * 3;
        const right = (r * COLS + Math.min(COLS - 1, c + 1)) * 3;
        const up = (Math.max(0, r - 1) * COLS + c) * 3;
        const down = (Math.min(ROWS - 1, r + 1) * COLS + c) * 3;
        const ax = place[right] - place[left];
        const ay = place[right + 1] - place[left + 1];
        const az = place[right + 2] - place[left + 2];
        const bx = place[up] - place[down];
        const by = place[up + 1] - place[down + 1];
        const bz = place[up + 2] - place[down + 2];
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const length = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        const i = (r * COLS + c) * 3;
        normal[i] = nx / length;
        normal[i + 1] = ny / length;
        normal[i + 2] = nz / length;
      }
  }
}
export default function SanggarCloth({ motif: first = "Kawung", wind: breeze = 3, imageUrl }: SanggarClothProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<{ cloth: Cloth; wake: () => void; paint: (picture: TexImageSource) => void; scale: () => [number, number] }>(null);
  const [motif, setMotif] = useState<ClothMotif>(first);
  const [wind, setWind] = useState(breeze);
  const [clips, setClips] = useState(() => Array<boolean>(CLIPS).fill(true));
  const [spread, setSpread] = useState(0.4); // Canvas share between the middle and the outer clip.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) {
      setFailed(true);
      return;
    }
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(program);
    const cloth = new Cloth();
    const buffers = [cloth.place, cloth.normal].map((data, slot) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 0, 0);
      return buffer;
    });
    const uv: number[] = [];
    const faces: number[] = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        uv.push((c / (COLS - 1)) * 2.8, (r / (ROWS - 1)) * 2);
        const i = r * COLS + c;
        if (r < ROWS - 1 && c < COLS - 1) faces.push(i, i + COLS, i + 1, i + 1, i + COLS, i + COLS + 1);
      }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const scaleAt = gl.getUniformLocation(program, "scale");
    const shadowAt = gl.getUniformLocation(program, "shadow");

    const scale = (): [number, number] => {
      const aspect = el.width / Math.max(1, el.height);
      const size = Math.min(aspect * 0.86, 1.06);
      return [size / aspect, size];
    };
    const draw = () => {
      gl.viewport(0, 0, el.width, el.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      [cloth.place, cloth.normal].forEach((data, slot) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[slot]);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      });
      gl.uniform2f(scaleAt, ...scale());
      // The shadow is flat, so the depth test keeps overlapping folds from darkening it twice.
      for (const shadow of [1, 0]) {
        gl.uniform1f(shadowAt, shadow);
        gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
      }
    };

    let frame = 0;
    let visible = false;
    let quiet = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = 0;
      const steps = Math.min(2, Math.max(1, Math.round((now - last) / 16.7)));
      last = now;
      let fastest = 0;
      for (let i = 0; i < steps; i++) fastest = cloth.step(1 / 60);
      draw();
      quiet = fastest < 0.0009 && !cloth.wind && !cloth.held ? quiet + 1 : 0;
      if (visible && quiet < 40) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      quiet = 0;
      if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    stage.current = {
      cloth,
      wake,
      scale,
      paint: (picture) => {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        draw();
      },
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      const [sx, sy] = scale();
      cloth.floor = (-0.97 - RAIL) / sy;
      setSpread((cloth.pinX(1) * sx) / 2);
      draw();
      wake();
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watch.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      stage.current = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  useEffect(() => {
    if (!imageUrl) return stage.current?.paint(paintMotif(motif));
    const picture = new Image();
    picture.crossOrigin = "anonymous";
    picture.onload = () => stage.current?.paint(picture);
    picture.src = imageUrl;
    return () => {
      picture.onload = null;
    };
  }, [motif, imageUrl]);

  useEffect(() => {
    if (!stage.current) return;
    stage.current.cloth.wind = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : wind;
    stage.current.wake();
  }, [wind]);

  const spot = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return [((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2];
  };
  const world = (x: number, y: number, z: number) => {
    const [sx, sy] = stage.current!.scale();
    const w = 1 - z * 0.2;
    return { x: (x * w) / sx, y: ((y - RAIL) * w) / sy };
  };
  const grab = (event: PointerEvent<HTMLElement>) => {
    if (!stage.current) return;
    const { cloth, wake } = stage.current;
    const [x, y] = spot(event);
    let node = -1;
    let nearest = 0.2;
    for (let n = 0; n < COLS * ROWS; n++) {
      const at = world(x, y, cloth.place[n * 3 + 2]);
      const distance = Math.hypot(at.x - cloth.place[n * 3], at.y - cloth.place[n * 3 + 1]);
      if (distance < nearest) [node, nearest] = [n, distance];
    }
    if (node < 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    cloth.held = { node, z: 0.34, ...world(x, y, 0.34) };
    wake();
  };
  const pull = (event: PointerEvent<HTMLElement>) => {
    const held = stage.current?.cloth.held;
    if (!held) return;
    const [x, y] = spot(event);
    Object.assign(held, world(x, y, held.z));
    stage.current!.wake();
  };
  const drop = () => {
    if (stage.current) stage.current.cloth.held = null;
  };
  const setClip = (next: boolean[]) => {
    setClips(next);
    if (!stage.current) return;
    stage.current.cloth.pinned = next;
    stage.current.wake();
  };
  const loose = clips.filter((on) => !on).length;

  return (
    <section className="@container bg-[#F7FBF8] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="relative h-[390px] overflow-hidden @3xl:h-[600px]">
        {failed ? (
          <p className="grid h-full place-items-center p-8 text-center text-xl font-bold">This browser cannot hang the cloth. It needs WebGL 2.</p>
        ) : (
          <>
            <div aria-hidden="true" className="absolute inset-x-[3%] h-3 rounded-full bg-[#2A140C]" style={{ top: `calc(${(1 - RAIL) * 50}% - 18px)` }} />
            <canvas
              ref={canvas}
              role="img"
              aria-label={`${motif} cloth hanging from ${CLIPS - loose} of ${CLIPS} clips. Drag to pull it.`}
              onPointerDown={grab}
              onPointerMove={pull}
              onPointerUp={drop}
              onPointerCancel={drop}
              className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
            />
            {clips.map((on, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={on}
                aria-label={`Clip ${i + 1}`}
                title={on ? "Let go" : "Clip it back"}
                onClick={() => setClip(clips.with(i, !on))}
                style={{ left: `${50 + (i / (CLIPS - 1) - 0.5) * 200 * spread}%`, top: `${(1 - RAIL) * 50}%` }}
                className={`group absolute grid h-14 w-11 -translate-1/2 cursor-pointer place-items-center rounded-lg ${FOCUS}`}
              >
                <span className={`block h-11 w-4 rounded border-2 border-[#2A140C] transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none ${on ? "bg-[#F4A91F]" : "-translate-y-2 rotate-[38deg] bg-[#F7FBF8]"}`} />
              </button>
            ))}
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-[#2A140C] px-4 py-3 text-[#F7FBF8] @md:px-6">
        <div role="group" aria-label="Motif" className="flex flex-wrap gap-x-5">
          {(["Kawung", "Parang", "Lurik", "Plain"] as const).map((name) => (
            <button key={name} type="button" aria-pressed={name === motif} onClick={() => setMotif(name)} className={`min-h-11 cursor-pointer text-[17px] decoration-[3px] underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-[#F7FBF8] ${name === motif ? "font-bold text-[#F4A91F] underline" : ""}`}>
              {name}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 flex-1 items-center gap-3 text-[17px] @md:max-w-[300px]">
          Wind
          <input type="range" min={0} max={10} step={0.5} value={wind} onChange={(event) => setWind(event.target.valueAsNumber)} aria-valuetext={wind ? `${wind} of 10` : "Still"} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#F4A91F]" />
          <span className="w-9 tabular-nums">{wind || "Still"}</span>
        </label>
        <button
          type="button"
          onClick={() => setClip(clips.map(() => loose > 0))}
          className="min-h-12 cursor-pointer rounded-lg bg-[#F4A91F] px-5 text-[17px] font-bold text-[#2A140C] hover:bg-[#F7FBF8] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F7FBF8] active:translate-y-px"
        >
          {loose ? "Hang it again" : "Let it all fall"}
        </button>
      </div>
    </section>
  );
}
