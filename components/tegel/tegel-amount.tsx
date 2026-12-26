// Tegel Amount: a money field that understands how people write money. "2,5jt", "750rb" and "12*18500+10%"
// all work, dots appear while you type, and the arrow keys change the digit beside the caret.
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

export type TegelAmountProps = {
  label?: string;
  /** What the amount is part of, in rupiah. Also the most that can be entered. */
  total?: number;
  defaultValue?: number;
  onChange?: (amount: number) => void;
};

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
const TILES = 40;
const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands", "millions", "ten millions", "hundred millions", "billions"];
const UNITS: Record<string, number> = { k: 1e3, rb: 1e3, ribu: 1e3, jt: 1e6, juta: 1e6, mlr: 1e9, miliar: 1e9 };

const dots = (value: number) => Math.round(value).toString().replace(/\B(?=(\d{3})+$)/g, ".");

/** Works out sums such as "2,5jt + 10%". Returns null when the text is not a sum yet. */
function evaluate(text: string): number | null {
  const parts = text.toLowerCase().replace(/rp\.?|\s/g, "").match(/\d[\d.,]*|[a-z]+|[+\-*/×:()%]|./g) ?? [];
  let at = 0;
  const fail = () => {
    throw new Error("not a sum");
  };
  const atom = (): number => {
    const part = parts[at++] ?? "";
    if (part === "(") {
      const inside = sum();
      return parts[at++] === ")" ? inside : fail();
    }
    if (!/^\d/.test(part)) return fail();
    const unit = UNITS[parts[at] ?? ""];
    if (unit) at++;
    // A comma marks decimals. Dots group thousands, unless they cannot: "2.5jt" is two and a half million.
    const grouped = /^\d{1,3}(\.\d{3})+$/.test(part);
    const plain = part.includes(",") ? part.replaceAll(".", "").replace(",", ".") : grouped ? part.replaceAll(".", "") : part;
    return Number.isFinite(+plain) ? +plain * (unit ?? 1) : fail();
  };
  const product = (): number => {
    let value = atom();
    while (/^([*×x/:])$/.test(parts[at] ?? "")) value = /[*×x]/.test(parts[at++]) ? value * atom() : value / atom();
    return value;
  };
  const sum = (): number => {
    let value = product();
    while (parts[at] === "+" || parts[at] === "-") {
      const sign = parts[at++] === "+" ? 1 : -1;
      const next = product();
      // As on a calculator, a percentage is taken from what came before it.
      if (parts[at] === "%") at++;
      else {
        value += sign * next;
        continue;
      }
      value += (sign * value * next) / 100;
    }
    return value;
  };
  try {
    const value = sum();
    return at === parts.length && Number.isFinite(value) ? Math.max(0, Math.round(value)) : null;
  } catch {
    return null;
  }
}

/** Writes a number in Indonesian words, the way a receipt asks for it. */
function inWords(value: number): string {
  const small = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"];
  const say = (n: number): string => {
    if (n < 12) return small[n];
    if (n < 20) return `${small[n - 10]} belas`;
    if (n < 100) return `${small[Math.floor(n / 10)]} puluh ${small[n % 10]}`;
    if (n < 1000) return `${n < 200 ? "seratus" : `${small[Math.floor(n / 100)]} ratus`} ${say(n % 100)}`;
    if (n < 2000) return `seribu ${say(n % 1000)}`;
    for (const [size, name] of [[1e12, "triliun"], [1e9, "miliar"], [1e6, "juta"], [1e3, "ribu"]] as const)
      if (n >= size) return `${say(Math.floor(n / size))} ${name} ${say(n % size)}`;
    return "";
  };
  return `${value ? say(value).replace(/\s+/g, " ").trim() : "nol"} rupiah`;
}

function Key({ name, title, onPress }: { name: string; title: string; onPress: () => void }) {
  return (
    <button type="button" title={title} onClick={onPress} className={`h-14 bg-white text-[19px] font-semibold hover:bg-[#D5E6B8] active:bg-[#14523F] active:text-white ${FOCUS}`}>
      {name}
    </button>
  );
}

export default function TegelAmount({ label = "Deposit for the veranda floor", total = 6_120_000, defaultValue = 2_500_000, onChange }: TegelAmountProps) {
  const [text, setText] = useState(dots(defaultValue));
  const [amount, setAmount] = useState(defaultValue);
  const [caret, setCaret] = useState<number | null>(null);
  const field = useRef<HTMLInputElement>(null);
  /** Digits that must stay to the right of the caret after the dots move. */
  const keepRight = useRef<number | null>(null);
  const id = useId();

  const plain = /^[\d.]*$/.test(text);
  const digitsAfter = (from: number) => text.slice(from).replaceAll(".", "").length;

  useLayoutEffect(() => {
    if (keepRight.current === null || !field.current) return;
    let spot = text.length;
    for (let left = keepRight.current; left > 0 && spot > 0; ) if (text[--spot] !== ".") left--;
    field.current.setSelectionRange(spot, spot);
    keepRight.current = null;
    setCaret(spot);
  }, [text]);

  const commit = (value: number, right = 0) => {
    const next = Math.min(Math.max(0, value), 999_999_999_999);
    keepRight.current = document.activeElement === field.current ? right : null;
    setText(next ? dots(next) : "");
    setAmount(next);
    onChange?.(next);
  };
  const type = (raw: string, spot: number) => {
    if (/^[\d.]*$/.test(raw)) {
      const digits = raw.replaceAll(".", "").slice(0, 12);
      const right = raw.slice(spot).replaceAll(".", "").length;
      // "2." may still become "2.5jt", so a dot that is being typed stays where it is.
      if (raw.endsWith(".") || /\.\d{1,2}$/.test(raw)) {
        if (raw.length > text.length) return setText(raw);
      }
      return commit(+digits, right);
    }
    setText(raw);
    const value = evaluate(raw);
    if (value !== null) {
      setAmount(value);
      onChange?.(value);
    }
  };
  const settle = () => {
    const value = evaluate(text);
    commit(text.trim() === "" ? 0 : (value ?? amount));
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") settle();
    if (event.key === "Escape") commit(amount);
    if ((event.key === "ArrowUp" || event.key === "ArrowDown") && plain) {
      event.preventDefault();
      const right = digitsAfter(event.currentTarget.selectionStart ?? text.length);
      commit(amount + (event.key === "ArrowUp" ? 1 : -1) * 10 ** right, right);
    }
  };
  /** The shorthand keys work on whatever number is in the field, so a phone keypad is enough. */
  const scale = (unit: "rb" | "jt") => {
    const base = evaluate(text.replace(/[a-z]+$/i, "")) ?? 0;
    commit(base * UNITS[unit]);
    field.current?.focus();
  };

  const over = amount > total;
  const filled = Math.min(TILES, Math.round((amount / total) * TILES));
  const longest = Math.max(text.length, 9);
  const place = caret !== null && plain ? PLACES[digitsAfter(caret)] : undefined;
  const hint = !plain
    ? evaluate(text) === null
      ? "Keep typing, this is not a sum yet"
      : `= Rp${dots(amount)}. Press Enter to use it`
    : place
      ? `Up and down change the ${place}`
      : "Try 2,5jt or 750rb or 12*185000+10%";

  return (
    <section style={TYPE} className="@container w-full bg-[#F4A3B5] text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <label htmlFor={id} className="block text-[20px] leading-6 font-semibold">
          {label}
        </label>
        <div className="mt-3 flex items-baseline gap-[0.12em] border-b-4 border-[#10241D] leading-none font-bold tracking-[-0.02em] focus-within:border-[#14523F]" style={{ fontSize: `min(104px, ${142 / (longest + 1.6)}cqw)` }}>
          <span aria-hidden="true">Rp</span>
          <input
            ref={field}
            id={id}
            value={text}
            placeholder="0"
            autoComplete="off"
            inputMode="decimal"
            aria-describedby={`${id}-hint ${id}-words`}
            aria-invalid={over || undefined}
            onChange={(event) => type(event.target.value, event.target.selectionStart ?? event.target.value.length)}
            onSelect={(event) => setCaret(event.currentTarget.selectionStart)}
            onKeyDown={keys}
            onBlur={() => {
              setCaret(null);
              settle();
            }}
            className="w-full min-w-0 bg-transparent py-[0.12em] tabular-nums outline-none placeholder:text-[#10241D]/70"
          />
        </div>
        <p id={`${id}-hint`} className="mt-3 min-h-6 text-[17px] leading-6" aria-live="polite">
          {hint}
        </p>
        <p id={`${id}-words`} className="mt-5 min-h-[4.2em] max-w-[34ch] text-[24px] leading-[1.25] font-semibold [text-wrap:balance] first-letter:uppercase">
          {inWords(amount)}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-0.5 @lg:grid-cols-4">
          <Key name="× 1.000" title="Times one thousand" onPress={() => scale("rb")} />
          <Key name="× 1.000.000" title="Times one million" onPress={() => scale("jt")} />
          <Key name="Half" title="Half of the total" onPress={() => commit(total / 2)} />
          <Key name="Everything" title="The whole total" onPress={() => commit(total)} />
        </div>
        <div className="mt-6 grid grid-cols-[repeat(20,1fr)] gap-0.5 @2xl:grid-cols-[repeat(40,1fr)]" aria-hidden="true">
          {Array.from({ length: TILES }, (_, i) => (
            <i key={i} className={`aspect-square transition-colors duration-200 motion-reduce:transition-none ${i < filled ? (over ? "bg-[#B3202C]" : "bg-[#14523F]") : "bg-[#F9CDD7]"}`} style={{ transitionDelay: `${i * 6}ms` }} />
          ))}
        </div>
        <p className="mt-2.5 min-h-6 text-[17px] leading-6" role="status">
          {over ? (
            <strong className="font-semibold">That is Rp{dots(amount - total)} more than the floor costs.</strong>
          ) : (
            <>
              {Math.round((amount / total) * 100)}% of Rp{dots(total)}. Rp{dots(total - amount)} is left for delivery day.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
