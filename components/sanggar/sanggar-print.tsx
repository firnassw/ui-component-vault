// Sanggar Print: any picture as a four-plate halftone print, separated and screened on the GPU.
// Drag a plate out of register, look through the loupe, or use your own photo. Nothing is uploaded.
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type SanggarPrintProps = { imageUrl?: string; dotSize?: number };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const PLATES = [
  { name: "Tosca", hex: "#1B9A89", angle: 15 },
  { name: "Morinda", hex: "#D5332A", angle: 75 },
  { name: "Turmeric", hex: "#F9BE2C", angle: 0 },
  { name: "Soga", hex: "#2A140C", angle: 45 },
];
const WIDTH = 880;
const HEIGHT = 1100;
const LOUPE = 0.17; // Loupe radius as a share of the print width.
const START: [number, number][] = [[-3, 2], [2, -2], [0, 3], [0, 0]];

const VERTEX = `#version 300 es
in vec2 corner; void main(){ gl_Position = vec4(corner, 0., 1.); }`;
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D picture; uniform vec2 size; uniform float cell; uniform vec2 shift[4]; uniform float angle[4];
uniform float on[4]; uniform vec3 ink[4]; uniform vec3 loupe; out vec4 color;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float grain(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float zoom = 1.;
  if (distance(p, loupe.xy) < loupe.z) { zoom = 4.; p = loupe.xy + (p - loupe.xy) / zoom; }
  vec3 paper = vec3(.969, .984, .973) * (.965 + .035 * grain(p * .9));
  for (int i = 0; i < 4; i++) {
    vec2 q = p - shift[i];
    vec3 dark = 1. - texture(picture, q / size).rgb;
    float black = min(dark.r, min(dark.g, dark.b));
    float amount = i == 0 ? dark.r - black * .7 : i == 1 ? dark.g - black * .7 : i == 2 ? dark.b - dark.g * .35 - black * .5 : smoothstep(.25, 1., black);
    if (q.x < 0. || q.y < 0. || q.x > size.x || q.y > size.y) amount = 0.;
    float a = radians(angle[i]);
    vec2 r = mat2(cos(a), -sin(a), sin(a), cos(a)) * q / cell * 6.2831853;
    float spot = (cos(r.x) + cos(r.y)) * .25 + .5;
    float soft = 1.6 / (cell * zoom);
    float inked = smoothstep(1. - amount - soft, 1. - amount + soft, spot) * step(.015, amount);
    inked *= .9 + .1 * grain(p * 1.7 + float(i) * 31.);
    paper *= mix(vec3(1.), ink[i], inked * on[i]);
  }
  color = vec4(paper, 1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** The built-in picture: half a papaya on a banana leaf, painted with gradients so the dots have something to do. */
function paintPapaya() {
  const canvas = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT });
  const c = canvas.getContext("2d")!;
  const fill = (stops: [number, string][], from: number[], to?: number[]) => {
    const g = to ? c.createLinearGradient(from[0], from[1], to[0], to[1]) : c.createRadialGradient(from[0], from[1], 0, from[0], from[1], from[2]);
    stops.forEach(([at, tone]) => g.addColorStop(at, tone));
    c.fillStyle = g;
  };
  fill([[0, "#fbe6a2"], [0.6, "#f6c9a0"], [1, "#e89a86"]], [0, 0], [WIDTH, HEIGHT]);
  c.fillRect(0, 0, WIDTH, HEIGHT);
  c.save();
  c.translate(470, 560);
  c.rotate(0.62);
  fill([[0, "#0f5a43"], [0.48, "#4fae6b"], [0.52, "#1c7a55"], [1, "#083c30"]], [0, -300], [0, 300]);
  c.beginPath();
  c.moveTo(-760, 0);
  c.bezierCurveTo(-420, -400, 360, -380, 760, 0);
  c.bezierCurveTo(360, 380, -420, 400, -760, 0);
  c.fill();
  c.strokeStyle = "rgba(190,230,160,.55)";
  for (let i = -14; i < 15; i++) {
    c.lineWidth = i % 2 ? 3 : 6;
    c.beginPath();
    c.moveTo(i * 52, 0);
    c.quadraticCurveTo(i * 52 + 60, -150, i * 52 + 170, -330);
    c.moveTo(i * 52, 0);
    c.quadraticCurveTo(i * 52 + 60, 150, i * 52 + 170, 330);
    c.stroke();
  }
  c.lineWidth = 14;
  c.beginPath();
  c.moveTo(-760, 0);
  c.lineTo(760, 0);
  c.stroke();
  c.restore();

  const papaya = (grow: number) => {
    c.beginPath();
    c.moveTo(0, -400 * grow);
    c.bezierCurveTo(150 * grow, -400 * grow, 170 * grow, -190 * grow, 225 * grow, 20 * grow);
    c.bezierCurveTo(290 * grow, 270 * grow, 160 * grow, 420 * grow, 0, 420 * grow);
    c.bezierCurveTo(-160 * grow, 420 * grow, -290 * grow, 270 * grow, -225 * grow, 20 * grow);
    c.bezierCurveTo(-170 * grow, -190 * grow, -150 * grow, -400 * grow, 0, -400 * grow);
  };
  c.save();
  c.translate(430, 560);
  c.rotate(-0.2);
  c.save();
  c.translate(46, 60);
  c.filter = "blur(26px)";
  c.fillStyle = "rgba(5,30,24,.75)";
  papaya(1.02);
  c.fill();
  c.restore();
  fill([[0, "#f6b733"], [0.5, "#d9a429"], [1, "#6f8d2c"]], [-250, -300], [260, 380]);
  papaya(1);
  c.fill();
  fill([[0, "#ff7d3c"], [0.62, "#fb6a2c"], [1, "#ffb25c"]], [0, 60, 430]);
  papaya(0.925);
  c.fill();
  fill([[0, "#5e130c"], [0.7, "#a32a15"], [1, "#e2521f"]], [0, 95, 265]);
  c.save();
  c.translate(0, 62);
  c.scale(0.86, 1);
  papaya(0.55);
  c.fill();
  papaya(0.5);
  c.clip();
  for (let i = 0; i < 190; i++) {
    const turn = i * 2.39996;
    const reach = Math.sqrt(i / 190) * 200;
    const x = Math.cos(turn) * reach * 0.66;
    const y = Math.sin(turn) * reach + 36;
    fill([[0, "#a9b0a4"], [0.28, "#39393a"], [1, "#0a0808"]], [x - 4, y - 5, 17]);
    c.beginPath();
    c.ellipse(x, y, 11, 14, turn, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
  c.restore();
  return canvas;
}

export default function SanggarPrint({ imageUrl, dotSize = 9 }: SanggarPrintProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const press = useRef<{ load: (picture: TexImageSource) => void; draw: (settings: Settings) => void }>(null);
  const [failed, setFailed] = useState(false);
  const [cell, setCell] = useState(dotSize);
  const [shifts, setShifts] = useState(START);
  const [plate, setPlate] = useState(1);
  const [on, setOn] = useState([true, true, true, true]);
  const [aligned, setAligned] = useState(false);
  const [loupe, setLoupe] = useState<[number, number]>([0.7, 0.62]);
  const [note, setNote] = useState("");
  const grab = useRef<{ kind: "plate" | "loupe"; x: number; y: number } | null>(null);

  type Settings = { cell: number; shifts: number[][]; on: boolean[]; aligned: boolean; loupe: number[] | null };
  const settings: Settings = { cell, shifts, on, aligned, loupe };
  const latest = useRef(settings);

  useEffect(() => {
    latest.current = settings;
    press.current?.draw(settings);
  });

  const cover = useCallback((source: CanvasImageSource, width: number, height: number) => {
    const sheet = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT });
    const scale = Math.max(WIDTH / width, HEIGHT / height);
    sheet.getContext("2d")!.drawImage(source, (WIDTH - width * scale) / 2, (HEIGHT - height * scale) / 2, width * scale, height * scale);
    press.current?.load(sheet);
    press.current?.draw(latest.current);
  }, []);

  useEffect(() => {
    const gl = canvas.current!.getContext("webgl2", { preserveDrawingBuffer: true });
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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(program, "corner"), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    gl.uniform2f(uniform("size"), WIDTH, HEIGHT);
    gl.uniform3fv(uniform("ink"), PLATES.flatMap(({ hex }) => rgb(hex)));

    press.current = {
      load: (picture) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture),
      draw: (now) => {
        gl.uniform1f(uniform("cell"), now.cell);
        gl.uniform2fv(uniform("shift"), now.shifts.flat());
        gl.uniform1fv(uniform("angle"), PLATES.map(({ angle }) => (now.aligned ? 45 + angle / 12 : angle)));
        gl.uniform1fv(uniform("on"), now.on.map(Number));
        gl.uniform3f(uniform("loupe"), (now.loupe?.[0] ?? 0) * WIDTH, (now.loupe?.[1] ?? 0) * HEIGHT, now.loupe ? LOUPE * WIDTH : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
    press.current.load(paintPapaya());
    press.current.draw(latest.current);
    if (imageUrl) {
      const picture = new Image();
      picture.crossOrigin = "anonymous";
      picture.onload = () => cover(picture, picture.naturalWidth, picture.naturalHeight);
      picture.onerror = () => setNote("That picture did not load, so here is a papaya.");
      picture.src = imageUrl;
    }
    return () => {
      press.current = null;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [cover, imageUrl]);

  const place = (event: PointerEvent<HTMLElement>) => {
    const box = canvas.current!.getBoundingClientRect();
    return { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
  };
  const drag = (event: PointerEvent<HTMLElement>) => {
    const held = grab.current;
    if (!held) return;
    const { x, y } = place(event);
    if (held.kind === "loupe") setLoupe(([lx, ly]) => [clamp(lx + x - held.x), clamp(ly + y - held.y)]);
    else setShifts((old) => old.with(plate, [limit(old[plate][0] + (x - held.x) * WIDTH), limit(old[plate][1] + (y - held.y) * HEIGHT)]));
    grab.current = { ...held, x, y };
  };
  const nudge = (event: KeyboardEvent) => {
    const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key];
    if (!step) return;
    event.preventDefault();
    setLoupe(([x, y]) => [clamp(x + step[0] * 0.03), clamp(y + step[1] * 0.024)]);
  };

  const printPhoto = async (file?: File) => {
    if (!file) return;
    try {
      const photo = await createImageBitmap(file);
      cover(photo, photo.width, photo.height);
      setNote(`Printing ${file.name}.`);
    } catch {
      setNote("That file is not a picture this browser can read.");
    }
  };
  const save = () => {
    press.current?.draw({ ...settings, loupe: null });
    const link = document.createElement("a");
    link.href = canvas.current!.toDataURL("image/png");
    link.download = "halftone-print.png";
    link.click();
    press.current?.draw(settings);
  };

  const off = Math.max(...shifts.flatMap(([x, y], i) => (on[i] ? [Math.hypot(x - shifts[3][0], y - shifts[3][1])] : [0])));

  return (
    <section className="@container bg-[#F7FBF8] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-x-12 gap-y-6 p-4 @md:p-6 @3xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] @3xl:p-10">
        <div className="relative mx-auto w-full max-w-[560px] self-start" onPointerMove={drag} onPointerUp={() => (grab.current = null)} onPointerCancel={() => (grab.current = null)}>
          {failed ? (
            <p className="grid aspect-[4/5] place-items-center bg-[#8FCFC0] p-8 text-center text-xl font-bold">This browser cannot run the press. It needs WebGL 2.</p>
          ) : (
            <>
              <canvas
                ref={canvas}
                width={WIDTH}
                height={HEIGHT}
                role="img"
                aria-label="Halftone print"
                onPointerDown={(event) => {
                  event.currentTarget.parentElement!.setPointerCapture(event.pointerId);
                  grab.current = { kind: "plate", ...place(event) };
                }}
                className="block aspect-[4/5] w-full cursor-move touch-pan-y shadow-[0_18px_40px_-18px_rgba(42,20,12,0.55)]"
              />
              <button
                type="button"
                aria-label="Loupe. Drag it, or move it with the arrow keys."
                onKeyDown={nudge}
                onPointerDown={(event) => {
                  event.currentTarget.parentElement!.setPointerCapture(event.pointerId);
                  grab.current = { kind: "loupe", ...place(event) };
                }}
                style={{ left: loupe[0] * 100 + "%", top: loupe[1] * 100 + "%", width: LOUPE * 200 + "%" }}
                className={`absolute aspect-square -translate-1/2 cursor-grab touch-none rounded-full border-[10px] border-[#2A140C] shadow-[0_10px_24px_-6px_rgba(42,20,12,0.7),inset_0_0_0_3px_#F4A91F] active:cursor-grabbing ${FOCUS}`}
              />
            </>
          )}
        </div>

        <div className="flex flex-col">
          <h2 style={{ fontFamily: DISPLAY }} className="text-4xl leading-[1.02] @4xl:text-5xl">{aligned ? "Hello, moiré" : off > 24 ? "Off register" : "Four plates, one papaya"}</h2>
          <p className="mt-5 text-[17px] leading-snug">Pick a plate, then drag the print to slide it. Move the loupe to see the dots.</p>

          <ul className="mt-5">
            {PLATES.map(({ name, hex, angle }, i) => (
              <li key={name} className={`flex items-center gap-3 rounded-lg pr-2 ${plate === i ? "bg-[#8FCFC0]" : ""}`}>
                <button type="button" aria-pressed={plate === i} onClick={() => setPlate(i)} className={`flex min-h-14 flex-1 cursor-pointer items-center gap-3 rounded-lg pl-3 text-left ${FOCUS}`}>
                  <span className="size-8 rounded-full" style={{ backgroundColor: hex, opacity: on[i] ? 1 : 0.25 }} />
                  <span className="text-lg font-bold">{name}</span>
                  <span className="text-base text-[#5C3D30] tabular-nums">{aligned ? "45" : angle}°</span>
                </button>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-base">
                  <input type="checkbox" checked={on[i]} onChange={() => setOn(on.with(i, !on[i]))} className="size-5 cursor-pointer accent-[#2A140C]" />
                  Print
                </label>
              </li>
            ))}
          </ul>

          <label className="mt-5 block text-[17px]">
            Dot size
            <input type="range" min={5} max={26} step={0.5} value={cell} onChange={(event) => setCell(event.target.valueAsNumber)} className="block h-11 w-full cursor-pointer accent-[#2A140C]" />
          </label>
          <div className="flex flex-wrap gap-x-6">
            <button type="button" onClick={() => setShifts([[0, 0], [0, 0], [0, 0], [0, 0]])} className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>Line up the plates</button>
            <button type="button" aria-pressed={aligned} onClick={() => setAligned(!aligned)} className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>{aligned ? "Turn the screens apart" : "Turn every screen to 45°"}</button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 @3xl:mt-auto">
            <label className="flex min-h-12 cursor-pointer items-center rounded-lg bg-[#2A140C] px-5 text-[17px] font-bold text-[#F7FBF8] hover:bg-[#B8281F] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2A140C]">
              Print my photo
              <input type="file" accept="image/*" className="sr-only" onChange={(event) => printPhoto(event.target.files?.[0])} />
            </label>
            <button type="button" onClick={save} className={`min-h-12 cursor-pointer rounded-lg bg-[#F4A91F] px-5 text-[17px] font-bold hover:bg-[#8FCFC0] active:translate-y-px ${FOCUS}`}>Save the print</button>
          </div>
          <p role="status" className="mt-2 min-h-6 text-base">{note}</p>
        </div>
      </div>
    </section>
  );
}

const clamp = (share: number) => Math.min(1, Math.max(0, share));
const limit = (pixels: number) => Math.min(90, Math.max(-90, pixels));
