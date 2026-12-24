// Sanggar Gamelan: a playable gong cycle. Sixteen beats run around the great gong, the bronze is modelled
// partial by partial, and you write the melody by striking the bars. Tuning is an approximate slendro.
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type SanggarGamelanProps = {
  /** Bar index (0 to 6) or null for a rest, sixteen beats ending on the great gong. */
  melody?: (number | null)[];
  tempo?: number;
  onChange?: (melody: (number | null)[]) => void;
};

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F7FBF8]";

const BEATS = 16;
const MELODY = [null, 2, null, 3, null, 4, null, 3, null, 5, null, 4, 3, 2, 3, 1];
// Cipher notation, with a dot below or above for the lower and upper octave.
const BARS = [
  { name: "6", octave: -1, cents: -245 },
  { name: "1", octave: 0, cents: 0 },
  { name: "2", octave: 0, cents: 231 },
  { name: "3", octave: 0, cents: 474 },
  { name: "5", octave: 0, cents: 717 },
  { name: "6", octave: 0, cents: 955 },
  { name: "1", octave: 1, cents: 1208 },
];
const pitch = (bar: number) => 272 * 2 ** (BARS[bar].cents / 1200);

type Voice = "gong" | "kenong" | "kempul" | "kethuk";
const VOICES: Record<Voice, { label: string; size: number }> = {
  gong: { label: "Gong", size: 58 },
  kenong: { label: "Kenong", size: 34 },
  kempul: { label: "Kempul", size: 26 },
  kethuk: { label: "Kethuk", size: 12 },
};
/** The instruments that mark time: who sounds on beat 1 to 16. */
const marks = (beat: number): Voice => (beat === 16 ? "gong" : beat % 4 === 0 ? "kenong" : beat % 4 === 2 && beat > 2 ? "kempul" : "kethuk");

class Orchestra {
  audio = new AudioContext();
  out: GainNode;
  constructor() {
    const { audio } = this;
    this.out = audio.createGain();
    this.out.gain.value = 0.5;
    const glue = audio.createDynamicsCompressor();
    // An open pavilion: two seconds of fading noise as the room.
    const room = audio.createConvolver();
    const echo = audio.createBuffer(2, audio.sampleRate * 2, audio.sampleRate);
    for (let side = 0; side < 2; side++) {
      const data = echo.getChannelData(side);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3.2;
    }
    room.buffer = echo;
    const wet = audio.createGain();
    wet.gain.value = 0.16;
    this.out.connect(glue);
    this.out.connect(room).connect(wet).connect(glue);
    glue.connect(audio.destination);
  }
  /** Bronze rings as a stack of partials that are not whole-number multiples, each fading at its own rate. */
  strike(at: number, pitchHz: number, partials: [ratio: number, loud: number, seconds: number][], loud: number) {
    const { audio } = this;
    for (const [ratio, share, seconds] of partials) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = pitchHz * ratio;
      volume.gain.setValueAtTime(0, at);
      volume.gain.linearRampToValueAtTime(loud * share, at + 0.004);
      volume.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
      tone.connect(volume).connect(this.out);
      tone.start(at);
      tone.stop(at + seconds);
    }
  }
  bar(bar: number, at = this.audio.currentTime, loud = 0.42) {
    this.strike(at, pitch(bar), [[1, 1, 1.7], [1.004, 0.4, 1.5], [2.76, 0.34, 0.5], [5.4, 0.16, 0.16], [8.9, 0.07, 0.06]], loud);
  }
  mark(voice: Voice, at = this.audio.currentTime) {
    // Two tones a couple of hertz apart make the slow wave a great gong is judged by.
    if (voice === "gong") this.strike(at, 54, [[1, 1, 7], [1.045, 0.8, 7], [2.02, 0.4, 4], [2.98, 0.16, 2], [4.2, 0.06, 0.8]], 0.75);
    if (voice === "kempul") this.strike(at, 142, [[1, 1, 2.2], [1.02, 0.5, 2], [2.4, 0.2, 0.7]], 0.42);
    if (voice === "kenong") this.strike(at, 408, [[1, 1, 1.9], [1.006, 0.5, 1.7], [2.1, 0.25, 0.8], [3.6, 0.1, 0.2]], 0.3);
    if (voice === "kethuk") this.strike(at, 236, [[1, 1, 0.16], [1.9, 0.4, 0.08]], 0.3);
  }
}

const SIZE = 560;
const spot = (beat: number, radius: number) => {
  const turn = (beat / BEATS) * Math.PI * 2 - Math.PI / 2;
  return [SIZE / 2 + Math.cos(turn) * radius, SIZE / 2 + Math.sin(turn) * radius];
};

export default function SanggarGamelan({ melody: first = MELODY, tempo: pace = 96, onChange }: SanggarGamelanProps) {
  const [melody, setMelody] = useState(first);
  const [tempo, setTempo] = useState(pace);
  const [peking, setPeking] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0); // 1 to 16 while sounding, 0 when silent.
  const [writing, setWriting] = useState<number | null>(null);
  const [struck, setStruck] = useState<{ bar: number; id: number } | null>(null);
  const orchestra = useRef<Orchestra>(null);
  const score = useRef({ melody, tempo, peking });

  useEffect(() => {
    score.current = { melody, tempo, peking };
  });
  useEffect(() => () => void orchestra.current?.audio.close(), []);

  const wake = () => {
    orchestra.current ??= new Orchestra();
    void orchestra.current.audio.resume();
    return orchestra.current;
  };

  useEffect(() => {
    if (!playing || !orchestra.current) return;
    const band = orchestra.current;
    let next = band.audio.currentTime + 0.08;
    let count = 0;
    const waiting = new Set<number>();
    // Notes are booked a little ahead on the audio clock, so a busy page cannot make the rhythm limp.
    const book = () => {
      while (next < band.audio.currentTime + 0.14) {
        const now = (count % BEATS) + 1;
        const { melody: tune, tempo: speed, peking: double } = score.current;
        const length = 60 / speed;
        const note = tune[now - 1];
        band.mark(marks(now), next);
        if (note !== null) band.bar(note, next);
        // Peking, the smallest metallophone, plays every note twice an octave higher.
        if (double) {
          const lead = note ?? tune[now % BEATS];
          if (lead !== null) for (const half of [0, 0.5]) band.strike(next + half * length, pitch(lead) * 2, [[1, 1, 0.5], [2.76, 0.25, 0.12]], 0.13);
        }
        const show = window.setTimeout(() => {
          waiting.delete(show);
          setBeat(now);
          if (note !== null) setStruck({ bar: note, id: performance.now() });
        }, (next - band.audio.currentTime) * 1000);
        waiting.add(show);
        next += length;
        count++;
      }
    };
    book();
    const timer = setInterval(book, 40);
    return () => {
      clearInterval(timer);
      waiting.forEach(clearTimeout);
    };
  }, [playing]);

  const write = (note: number | null) => {
    if (writing === null) return;
    const next = melody.with(writing - 1, note);
    setMelody(next);
    onChange?.(next);
    setWriting(writing === BEATS ? 1 : writing + 1);
  };
  const hit = (bar: number) => {
    wake().bar(bar);
    setStruck({ bar, id: performance.now() });
    write(bar);
  };
  const keys = (event: { key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean }) => {
    const bar = Number(event.key) - 1;
    if (bar >= 0 && bar < BARS.length && !event.metaKey && !event.ctrlKey && !event.altKey) hit(bar);
  };
  const listen = useRef(keys);
  useEffect(() => {
    listen.current = keys;
  });
  // While a beat is open the number keys work wherever the focus is.
  const open = writing !== null;
  useEffect(() => {
    if (!open) return;
    const press = (event: globalThis.KeyboardEvent) => listen.current(event);
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, [open]);

  return (
    <section
      className="@container bg-[#B8281F] text-[#F7FBF8]"
      style={{ fontFamily: TEXT }}
      onKeyDown={(event) => {
        if (!open) keys(event);
      }}
    >
      <div className="mx-auto max-w-[1180px] p-4 @md:p-6 @4xl:p-9">
        <div className="grid grid-cols-1 items-center gap-8 @4xl:grid-cols-[minmax(0,560px)_minmax(0,1fr)] @4xl:gap-12">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden="true">
              <circle cx={SIZE / 2} cy={SIZE / 2} r="236" className="fill-[#8E1B14]" />
              {melody.map((note, i) => {
                const [x1, y1] = spot(i + 1, 92);
                const [x2, y2] = spot(i + 1, note === null ? 94 : 112 + note * 15);
                const on = beat === i + 1;
                return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} strokeLinecap="round" className={`transition-[stroke] duration-100 [stroke-width:19] ${on ? "stroke-[#F7FBF8]" : note === null ? "stroke-[#B8281F]" : "stroke-[#F4A91F]"}`} />;
              })}
              {melody.map((_, i) => {
                const voice = marks(i + 1);
                const [x, y] = spot(i + 1, 236);
                const radius = VOICES[voice].size / 2;
                const on = beat === i + 1;
                return (
                  <g key={i} className={`transition-transform duration-100 [transform-box:fill-box] [transform-origin:center] ${on ? "scale-125" : ""}`}>
                    <circle cx={x} cy={y} r={radius} className={`stroke-[#2A140C] [stroke-width:3] ${on ? "fill-[#F7FBF8]" : "fill-[#F4A91F]"}`} />
                    {radius > 8 && <circle cx={x} cy={y} r={radius * 0.36} className="fill-[#8A4A18]" />}
                  </g>
                );
              })}
            </svg>
            {melody.map((note, i) => {
              const [x, y] = spot(i + 1, 164);
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={writing === i + 1}
                  aria-label={`Beat ${i + 1}, ${note === null ? "rest" : `note ${BARS[note].name}`}, ${VOICES[marks(i + 1)].label.toLowerCase()}. Choose it, then strike a bar.`}
                  onClick={() => setWriting(writing === i + 1 ? null : i + 1)}
                  style={{ left: (x / SIZE) * 100 + "%", top: (y / SIZE) * 100 + "%", rotate: `${(i + 1) * 22.5}deg` }}
                  className={`absolute h-[26%] w-[10%] -translate-1/2 cursor-pointer rounded-full border-2 hover:border-[#F7FBF8]/70 ${FOCUS} ${writing === i + 1 ? "border-[#F7FBF8] bg-[#F7FBF8]/20" : "border-transparent"}`}
                />
              );
            })}
            <button
              type="button"
              aria-pressed={playing}
              onClick={() => {
                wake();
                setPlaying(!playing);
                if (playing) setBeat(0);
              }}
              style={{ fontFamily: DISPLAY }}
              className={`absolute top-1/2 left-1/2 grid aspect-square w-[25%] -translate-1/2 cursor-pointer place-items-center rounded-full bg-[#F4A91F] text-[clamp(17px,4.6cqw,28px)] text-[#2A140C] shadow-[inset_0_0_0_7px_#8A4A18,inset_0_0_0_10px_#F4A91F] hover:bg-[#F7FBF8] @4xl:text-3xl ${FOCUS}`}
            >
              {playing ? "Stop" : "Play"}
            </button>
          </div>

          <div>
            <p aria-live="polite" style={{ fontFamily: DISPLAY }} className="text-[30px] leading-[1.1] text-balance @4xl:text-[42px]">
              {writing === null ? "Sixteen beats, home to the great gong" : `Beat ${writing}. Strike a bar to write it`}
            </p>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-snug">
              {writing === null ? "Choose a beat in the ring to change its note. Longer rays are higher notes." : "Each note moves you on to the next beat. Number keys 1 to 7 work too."}
            </p>
            {writing !== null && (
              <span className="mt-3 flex gap-6">
                <button type="button" onClick={() => write(null)} className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>Write a rest</button>
                <button type="button" onClick={() => setWriting(null)} className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>Done</button>
              </span>
            )}
            <label className="mt-5 flex min-h-11 items-center gap-4 text-[17px]">
              Tempo
              <input type="range" min={40} max={200} value={tempo} onChange={(event) => setTempo(event.target.valueAsNumber)} aria-valuetext={`${tempo} beats a minute`} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#F4A91F]" />
              <span className="w-9 tabular-nums">{tempo}</span>
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[17px]">
              <input type="checkbox" checked={peking} onChange={() => setPeking(!peking)} className="size-5 cursor-pointer accent-[#F4A91F]" />
              Peking doubles every note, high up
            </label>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[17px]">
              {(Object.keys(VOICES) as Voice[]).map((voice) => (
                <li key={voice}>
                  <button type="button" onClick={() => wake().mark(voice)} className={`flex min-h-11 cursor-pointer items-center gap-2 hover:underline ${FOCUS}`}>
                    <span className="rounded-full border-2 border-[#2A140C] bg-[#F4A91F]" style={{ width: VOICES[voice].size * 0.62, height: VOICES[voice].size * 0.62 }} />
                    {VOICES[voice].label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div role="group" aria-label="Saron, seven bronze bars" className="mt-8 flex items-center gap-1.5 rounded-2xl bg-[#2A140C] p-3 @md:gap-3 @md:p-5">
          {BARS.map(({ name, octave }, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Bar ${i + 1}, note ${name}${octave < 0 ? " low" : octave > 0 ? " high" : ""}`}
              onPointerDown={(event) => {
                if (event.button === 0) hit(i);
              }}
              onClick={(event) => {
                // Keyboard and assistive clicks have no pointer behind them.
                if (event.detail === 0) hit(i);
              }}
              style={{ height: `clamp(104px, ${30 - i * 1.7}cqw, ${196 - i * 12}px)` } as CSSProperties}
              className={`relative grid flex-1 cursor-pointer touch-manipulation place-items-center overflow-hidden rounded-lg bg-[linear-gradient(to_right,#C98216,#F4A91F_24%,#FFCB62_46%,#F4A91F_70%,#B87412)] text-[#2A140C] active:translate-y-1 ${FOCUS}`}
            >
              {struck?.bar === i && <span key={struck.id} className="absolute inset-0 bg-[#F7FBF8] opacity-0 transition-opacity duration-500 ease-out starting:opacity-90" />}
              <span className="absolute top-2.5 size-2.5 rounded-full bg-[#2A140C]" />
              <span className="absolute bottom-2.5 size-2.5 rounded-full bg-[#2A140C]" />
              <span style={{ fontFamily: DISPLAY }} className="relative grid justify-items-center text-2xl leading-none @md:text-4xl">
                <span className={`mb-1 size-1.5 rounded-full ${octave > 0 ? "bg-[#2A140C]" : ""}`} />
                {name}
                <span className={`mt-1 size-1.5 rounded-full ${octave < 0 ? "bg-[#2A140C]" : ""}`} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
