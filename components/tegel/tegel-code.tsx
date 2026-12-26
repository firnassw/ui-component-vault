// Tegel Code: a one-time code field built on a single real input, so paste, autofill and screen readers work.
// Paste a whole message and it finds the code. Tap any digit to replace only that one.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

export type TegelCodeProps = {
  title?: string;
  length?: number;
  /** How long a code stays good. */
  seconds?: number;
  tries?: number;
  /** Checks the code. Leave it out and the component makes up its own code to try. */
  onVerify?: (code: string) => Promise<boolean>;
  onResend?: () => void;
};

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
const STAR = "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z";
const FAN = "M0 0H15A15 15 0 0 1 0 15ZM40 0V15A15 15 0 0 1 25 0ZM40 40H25A15 15 0 0 1 40 25ZM0 40V25A15 15 0 0 1 15 40Z";

const draw = (length: number) => Array.from(crypto.getRandomValues(new Uint8Array(length)), (value) => value % 10).join("");
const grouped = (code: string) => code.replace(new RegExp(`(.{${Math.ceil(code.length / 2)}})(?=.)`), "$1 ");

export default function TegelCode({ title = "Enter your pickup code", length = 6, seconds = 120, tries = 3, onVerify, onResend }: TegelCodeProps) {
  const [sent, setSent] = useState(() => draw(length));
  const [code, setCode] = useState("");
  const [at, setAt] = useState(0);
  const [state, setState] = useState<"typing" | "checking" | "wrong" | "right">("typing");
  const [tried, setTried] = useState(0);
  const [left, setLeft] = useState(seconds);
  const [focused, setFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const id = useId();
  const done = state === "right";
  const closed = left === 0 || tried >= tries;

  useEffect(() => {
    if (done) return;
    const end = Date.now() + seconds * 1000;
    const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 500);
    return () => clearInterval(timer);
  }, [sent, seconds, done]);

  // A digit under the caret stays selected, so typing replaces it instead of pushing the rest along.
  useLayoutEffect(() => {
    if (document.activeElement === input.current) input.current?.setSelectionRange(at, at < code.length ? at + 1 : at);
  }, [at, code, focused]);

  const check = async (full: string) => {
    setState("checking");
    const ok = await (onVerify ? onVerify(full) : new Promise<boolean>((resolve) => setTimeout(() => resolve(full === sent), 600)));
    if (ok) return setState("right");
    setState("wrong");
    setTried((count) => count + 1);
    setCode("");
    setAt(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      row.current?.animate([0, -10, 8, -5, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 320 });
    requestAnimationFrame(() => input.current?.focus());
  };
  const put = (next: string, caret: number) => {
    if (state === "checking" || state === "right" || closed) return;
    const digits = next.replace(/\D/g, "").slice(0, length);
    setCode(digits);
    setAt(Math.min(caret, digits.length));
    setState("typing");
    if (digits.length === length && (digits !== code || caret >= length)) void check(digits);
  };
  /** Takes the first run of digits that is long enough, so "Code 482 913, good for 2 minutes" works. */
  const paste = (text: string) => {
    const run = new RegExp(`(?:\\d[\\s-]?){${length}}`).exec(text)?.[0] ?? text;
    const digits = run.replace(/\D/g, "").slice(0, length);
    if (digits) put(digits, digits.length);
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    const move = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: code.length }[event.key];
    if (move === undefined) return;
    event.preventDefault();
    setAt(Math.max(0, Math.min(code.length, move)));
  };
  const renew = () => {
    onResend?.();
    setSent(draw(length));
    setCode("");
    setAt(0);
    setTried(0);
    setLeft(seconds);
    setState("typing");
    setCopied(false);
    requestAnimationFrame(() => input.current?.focus());
  };

  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  const remaining = tries - tried;
  const message =
    state === "right"
      ? "That is the one. Your tiles are ready at the counter."
      : state === "checking"
        ? "Checking"
        : left === 0
          ? "This code has run out. Ask for a new one."
          : remaining <= 0
            ? "Too many tries. Ask for a new code."
            : state === "wrong"
              ? `Not that one. ${remaining} ${remaining === 1 ? "try" : "tries"} left.`
              : `Good for ${clock}`;

  return (
    <section style={TYPE} className="@container w-full bg-white text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <h2 id={`${id}-title`} className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">
          {title}
        </h2>
        <div ref={row} className="relative mt-6 flex gap-0.5 [perspective:900px]">
          {Array.from({ length }, (_, i) => {
            const digit = code[i];
            const here = focused && at === i && state !== "right" && !closed;
            return (
              <div key={i} aria-hidden="true" data-cell className={`relative aspect-[4/5] min-w-0 flex-1 ${i === Math.ceil(length / 2) ? "ml-3 @2xl:ml-5" : ""}`}>
                <div
                  className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
                  style={{ transform: state === "right" ? "rotateY(180deg)" : "none", transitionDelay: `${i * 70}ms` }}
                >
                  <div className={`absolute inset-0 grid place-items-center overflow-hidden text-[clamp(30px,10.5cqw,76px)] leading-none font-bold [backface-visibility:hidden] ${closed ? "bg-[#EEF1EA] text-[#10241D]/60" : digit ? "bg-[#14523F] text-white" : "bg-[#D5E6B8]"} ${here ? "shadow-[inset_0_0_0_4px_#F4A3B5]" : ""}`}>
                    {digit ? (
                      <span key={digit + i} className="translate-y-[0.06em] transition duration-200 starting:-translate-y-full motion-reduce:transition-none">
                        {digit}
                      </span>
                    ) : here ? (
                      <i className="h-1/2 w-1 bg-[#14523F]" />
                    ) : null}
                  </div>
                  <svg viewBox="0 0 40 40" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-[#14523F] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <path d={FAN} fill="#D5E6B8" />
                    <path d={STAR} fill="#F4A3B5" />
                    <path d="M20 12L28 20L20 28L12 20Z" fill="#14523F" />
                  </svg>
                </div>
              </div>
            );
          })}
          <input
            ref={input}
            value={code}
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-note`}
            aria-invalid={state === "wrong" || undefined}
            readOnly={state === "checking" || state === "right" || closed}
            onChange={(event) => put(event.target.value, event.target.selectionStart ?? event.target.value.length)}
            onPaste={(event) => {
              event.preventDefault();
              paste(event.clipboardData.getData("text"));
            }}
            onKeyDown={keys}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onClick={(event) => {
              const cells = [...row.current!.querySelectorAll("[data-cell]")];
              const hit = cells.findIndex((cell) => event.clientX <= cell.getBoundingClientRect().right);
              setAt(Math.min(code.length, hit < 0 ? length : hit));
            }}
            className="absolute inset-0 size-full cursor-text opacity-0"
          />
        </div>
        <p id={`${id}-note`} role={state === "typing" && !closed ? undefined : "status"} className={`mt-4 min-h-7 text-[20px] leading-7 font-semibold tabular-nums ${state === "wrong" || closed ? "text-[#B3202C]" : "text-[#14523F]"}`}>
          {message}
        </p>

        <div className="mt-6 flex flex-wrap items-stretch gap-0.5">
          {!onVerify && (
            <div className="flex min-w-0 flex-1 basis-80 items-center justify-between gap-4 bg-[#F4A3B5] py-3 pr-3 pl-4">
              <p className="text-[17px] leading-6">
                Text message, for trying it out
                <br />
                <strong className="font-semibold">Your pickup code is {grouped(sent)}. Show it at the counter.</strong>
              </p>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(`Your pickup code is ${grouped(sent)}. Show it at the counter.`);
                    setCopied(true);
                  } catch {
                    // Without clipboard access the message goes straight into the field.
                    paste(sent);
                  }
                  input.current?.focus();
                }}
                className={`h-12 shrink-0 bg-white px-4 text-[17px] font-semibold hover:bg-[#D5E6B8] ${FOCUS}`}
              >
                {copied ? "Now paste it" : "Copy text"}
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={renew}
            className={`min-h-14 flex-1 basis-44 px-5 text-[17px] font-semibold ${closed ? "bg-[#14523F] text-white hover:bg-[#10241D]" : "bg-[#D5E6B8] hover:bg-[#C3D99D]"} ${FOCUS}`}
          >
            Send a new code
          </button>
        </div>
      </div>
    </section>
  );
}
