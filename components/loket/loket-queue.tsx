// Loket Queue: your queue number, the people in front of you, and the counter calling them one by one.
// The sample line moves by itself every turnSeconds. Set it to 0 and remount with a new line when your server drives it.
import { useEffect, useRef, useState } from "react";

export type LoketQueueProps = {
  letter?: string;
  yours?: number;
  line?: number[];
  counter?: number;
  minutesEach?: number;
  turnSeconds?: number;
  onSwap?: (line: number[]) => void;
};

// Load Sofia Sans and Sofia Sans Extra Condensed from Google Fonts. Until they arrive, Arial narrowed to
// the same width stands in, so nothing overflows.
const TEXT = "'Sofia Sans', 'Segoe UI', Arial, sans-serif";
const FIGURES = "'Sofia Sans Extra Condensed', 'Loket Narrow', sans-serif";
const FALLBACK = "@font-face{font-family:'Loket Narrow';src:local('Arial Bold'),local('Arial'),local('Roboto'),local('Liberation Sans');font-weight:100 900;size-adjust:66%}";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A7A]";
const LINE = [42, 43, 44, 45, 46, 47, 48, 49, 50]; // The first number is at the counter.

const digits = (number: number) => String(number).padStart(3, "0");

/** The two-tone chime and spoken call you hear in a waiting room. Needs a click first, as browsers require. */
function callOut(number: string, counter: number) {
  const audio = new AudioContext();
  [659, 523].forEach((pitch, i) => {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const at = audio.currentTime + i * 0.55;
    tone.frequency.value = pitch;
    volume.gain.setValueAtTime(0.25, at);
    volume.gain.exponentialRampToValueAtTime(0.001, at + 0.9);
    tone.connect(volume).connect(audio.destination);
    tone.start(at);
    tone.stop(at + 0.9);
    if (i) tone.onended = () => audio.close();
  });
  const words = new SpeechSynthesisUtterance(`Number ${[...number].join(" ")}, counter ${counter}`);
  words.lang = "en-GB";
  words.rate = 0.9;
  setTimeout(() => speechSynthesis.speak(words), 1300);
}

export default function LoketQueue({ letter = "A", yours = 47, line = LINE, counter = 3, minutesEach = 3, turnSeconds = 12, onSwap }: LoketQueueProps) {
  const [queue, setQueue] = useState(line);
  const [sound, setSound] = useState(false);
  const [note, setNote] = useState("");
  const called = useRef(false);

  const [serving, ...waiting] = queue;
  const ahead = waiting.indexOf(yours);
  const myTurn = serving === yours;
  const behind = waiting[ahead + 1];

  useEffect(() => {
    if (!turnSeconds || myTurn) return;
    const timer = setInterval(() => setQueue((current) => current.slice(1)), turnSeconds * 1000);
    return () => clearInterval(timer);
  }, [turnSeconds, myTurn]);

  useEffect(() => {
    if (!myTurn || !sound || called.current) return;
    called.current = true;
    callOut(letter + digits(yours), counter);
  }, [myTurn, sound, letter, yours, counter]);

  const letNextGo = () => {
    const place = ahead + 1;
    const next = queue.with(place, behind).with(place + 1, yours);
    setQueue(next);
    setNote(`${letter} ${digits(behind)} now goes before you.`);
    onSwap?.(next);
  };

  return (
    <section className="@container bg-[#F9C3D0] text-[#1B2A7A]" style={{ fontFamily: TEXT }}>
      <style href="loket-narrow" precedence="low">{FALLBACK}</style>
      <div className="mx-auto max-w-[1080px] px-4 pt-5 @3xl:px-8 @3xl:pt-8">
        <div className="grid gap-x-12 gap-y-6 @3xl:grid-cols-[auto_1fr] @3xl:items-end">
          <div>
            <h2 className="text-xl font-bold">Your number</h2>
            <p style={{ fontFamily: FIGURES }} className="mt-3 text-[clamp(100px,48cqw,300px)] leading-[0.74] whitespace-nowrap font-extrabold tracking-tight tabular-nums @3xl:text-[clamp(240px,31cqw,340px)]">
              <span className="font-normal">{letter}</span> {digits(yours)}
            </p>
          </div>
          <div className="@3xl:pb-1">
            <p aria-live="polite" className="text-3xl leading-[1.05] font-bold text-balance @3xl:text-4xl">
              {myTurn ? `Your turn. Go to counter ${counter}.` : ahead === 0 ? "You are next. Stay close." : `${ahead} ${ahead === 1 ? "person" : "people"} before you, about ${ahead * minutesEach} minutes.`}
            </p>
            <div className="mt-3 flex flex-col items-start">
              <button
                type="button"
                aria-pressed={sound}
                onClick={() => {
                  setSound(!sound);
                  if (!sound) callOut(letter + digits(yours), counter);
                }}
                className={`min-h-11 cursor-pointer text-left text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}
              >
                {sound ? "Voice call is on. Turn it off" : "Call my number out loud"}
              </button>
              {!myTurn && behind !== undefined && (
                <button type="button" onClick={letNextGo} className={`min-h-11 cursor-pointer text-left text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}>
                  {`Let ${letter} ${digits(behind)} go first`}
                </button>
              )}
              <p role="status" className="min-h-6 text-[17px]">{note}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-end border-b-4 border-[#1B2A7A]">
          <div className="grid w-[88px] shrink-0 justify-items-center bg-[#1B2A7A] pt-3 text-white @3xl:w-[150px]">
            <span className="text-base font-bold @3xl:text-lg">Counter {counter}</span>
            <span
              key={serving}
              style={{ fontFamily: FIGURES }}
              className={`mt-3 px-3 pt-2 pb-4 text-4xl leading-none font-extrabold text-[#1B2A7A] tabular-nums transition duration-500 motion-reduce:transition-none starting:translate-x-6 starting:opacity-0 @3xl:text-5xl ${myTurn ? "bg-[#FFE27A]" : "bg-white"}`}
            >
              {digits(serving)}
            </span>
          </div>
          <ol aria-label="Waiting line" className="relative ml-3 h-[92px] min-w-0 flex-1 overflow-hidden @3xl:ml-5 @3xl:h-[112px]">
            {waiting.map((number, i) => (
              <li
                key={number}
                aria-current={number === yours || undefined}
                style={{ fontFamily: FIGURES, left: `calc(min(92px, (100% - 80px) / ${Math.max(1, ahead)}) * ${i})`, zIndex: number === yours ? 99 : i }}
                className={`absolute bottom-0 border-2 border-b-0 border-[#1B2A7A] pl-1.5 leading-none tabular-nums transition-[left] duration-500 motion-reduce:transition-none ${
                  number === yours ? "h-[88px] w-20 bg-[#FFE27A] pt-3 text-5xl font-extrabold @3xl:h-[108px]" : "h-16 w-[68px] bg-white pt-1.5 pl-0 text-2xl font-bold [writing-mode:vertical-lr] @xl:pt-2 @xl:pl-1.5 @xl:text-3xl @xl:[writing-mode:horizontal-tb] @3xl:h-20"
                }`}
              >
                {digits(number)}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
