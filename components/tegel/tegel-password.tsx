// Tegel Password: a password field that shows which part is weak and why, instead of a list of rules.
// It splits the password into words, runs, years and leftovers, then estimates the guesses each one takes.
// Everything is worked out in the browser. Nothing is sent or stored.
import { useId, useMemo, useState } from "react";

export type PasswordCheck = { guesses: number; strong: boolean };
export type TegelPasswordProps = {
  label?: string;
  defaultValue?: string;
  /** Guesses a second an attacker is assumed to make against a slow, salted hash. */
  speed?: number;
  onChange?: (password: string, check: PasswordCheck) => void;
};
type Piece = { from: number; to: number; kind: string; tip: string; log: number };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#F4A3B5]";

// Words that turn up in leaked lists, most common first. Swap in a longer list for production.
const COMMON =
  "password admin welcome iloveyou sayang dragon monkey indonesia football master jakarta sunshine princess login letmein shadow bandung cinta superman batman freedom ganteng cantik rahasia merdeka surabaya garuda bintang matahari bismillah keluarga persib persija kucing naruto pokemon michael jordan ashley daniel charlie hello secret summer winter spring autumn flower cookie banana orange cheese coffee tegel rumah ubin google android samsung computer internet server guest user test love baby angel happy lucky money power killer hunter ranger soccer hockey tiger eagle melati mawar anggrek kopi nasi bakso semangat sukses bahagia sahabat teman mama papa ayah bunda adik kakak januari februari maret april agustus oktober desember senin selasa rabu kamis jumat sabtu minggu".split(" ");
const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890", "abcdefghijklmnopqrstuvwxyz"];
const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", $: "s", "!": "i" };

/** Every weak stretch that can be recognised, with its number of guesses as a power of ten. */
function findPieces(password: string): Piece[] {
  const found: Piece[] = [];
  const lower = password.toLowerCase();
  const unleet = [...lower].map((letter) => LEET[letter] ?? letter).join("");
  COMMON.forEach((word, rank) => {
    for (const [line, extra] of [[lower, 0], [unleet, 0.6]] as const) {
      for (let at = line.indexOf(word); at >= 0; at = line.indexOf(word, at + 1)) {
        const capital = password.slice(at, at + word.length) === lower.slice(at, at + word.length) ? 0 : 0.3;
        found.push({ from: at, to: at + word.length, kind: "common word", tip: "is on every guessing list", log: Math.log10(rank * 4 + 10) + capital + extra });
      }
    }
  });
  for (let from = 0; from < password.length; from++) {
    let same = from + 1;
    while (same < password.length && lower[same] === lower[from]) same++;
    if (same - from >= 3) found.push({ from, to: same, kind: "repeat", tip: "is one key pressed again and again", log: Math.log10(40 * (same - from)) });
    for (const row of ROWS)
      for (const line of [row, [...row].reverse().join("")]) {
        const start = line.indexOf(lower[from]);
        let length = 1;
        while (start >= 0 && from + length < password.length && line[start + length] === lower[from + length]) length++;
        if (length >= 3) found.push({ from, to: from + length, kind: "keyboard run", tip: "follows the keys in order", log: Math.log10(30 * length) });
      }
    const digits = /^\d+/.exec(password.slice(from))?.[0] ?? "";
    if (/^(19|20)\d\d/.test(digits)) found.push({ from, to: from + 4, kind: "year", tip: "is a year, and there are only about 130 to try", log: 2.1 });
    if (/^(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])(\d{4}|\d\d)/.test(digits)) {
      const size = digits.length >= 8 && /^\d{4}(19|20)/.test(digits) ? 8 : 6;
      found.push({ from, to: from + size, kind: "date", tip: "is a date, and birthdays are tried early", log: 4.6 });
    }
  }
  return found;
}

/** Picks the split that needs the fewest guesses, which is the one an attacker would use. */
function split(password: string): { pieces: Piece[]; log: number } {
  const known = findPieces(password);
  const best: { log: number; pieces: Piece[] }[] = [{ log: 0, pieces: [] }];
  for (let to = 1; to <= password.length; to++) {
    const before = best[to - 1];
    const last = before.pieces.at(-1);
    const joined = last?.kind === "random";
    const piece = { from: joined ? last.from : to - 1, to, kind: "random", tip: "has no pattern", log: (joined ? last.log : 0) + 1.15 };
    best[to] = { log: before.log + 1.15, pieces: [...(joined ? before.pieces.slice(0, -1) : before.pieces), piece] };
    for (const option of known) {
      if (option.to !== to) continue;
      const log = best[option.from].log + option.log;
      if (log < best[to].log) best[to] = { log, pieces: [...best[option.from].pieces, option] };
    }
  }
  const { pieces, log } = best[password.length];
  // The order of the pieces has to be guessed too.
  let order = 0;
  for (let i = 2; i <= pieces.length; i++) order += Math.log10(i);
  return { pieces, log: log + order };
}

function duration(seconds: number) {
  const steps: [number, string][] = [[60, "second"], [60, "minute"], [24, "hour"], [30.4, "day"], [12, "month"], [100, "year"]];
  let value = seconds;
  if (value < 1) return "less than a second";
  for (const [size, name] of steps) {
    if (value < size) return `${Math.round(value)} ${name}${Math.round(value) === 1 ? "" : "s"}`;
    value /= size;
  }
  return "centuries";
}

/** Three made-up words built from syllables, so they can be said aloud and remembered. */
function invent() {
  const syllables = [..."bdgjklmnprstw"].flatMap((letter) => [..."aeiou"].map((vowel) => letter + vowel));
  const random = crypto.getRandomValues(new Uint32Array(9));
  const parts = Array.from(random, (value) => syllables[value % syllables.length]);
  return [0, 3, 6].map((at) => parts.slice(at, at + 3).join("")).join("-");
}

export default function TegelPassword({ label = "Choose a password", defaultValue = "Jakarta2026qwerty", speed = 10_000, onChange }: TegelPasswordProps) {
  const [password, setPassword] = useState(defaultValue);
  const [shown, setShown] = useState(true);
  const [caps, setCaps] = useState(false);
  const id = useId();
  const { pieces, log } = useMemo(() => split(password), [password]);

  const strong = log >= 11;
  const weakest = [...pieces].filter((piece) => piece.kind !== "random").sort((a, b) => b.to - b.from - (a.to - a.from))[0];
  const time = duration(10 ** Math.min(log, 60) / 2 / speed);
  const change = (next: string) => {
    setPassword(next);
    const check = split(next);
    onChange?.(next, { guesses: 10 ** check.log, strong: check.log >= 11 });
  };

  let advice = "Longer is stronger. Three unrelated words beat one word with symbols.";
  if (password && strong) advice = "Nothing here is on a guessing list. Keep it in a password manager, and use it for one account only.";
  else if (weakest) advice = `${shown ? `"${password.slice(weakest.from, weakest.to)}"` : `The ${weakest.kind}`} ${weakest.tip}. Add a word that has nothing to do with it.`;
  else if (password) advice = "No pattern, but too short. A few more characters make a big difference.";

  return (
    <section style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-9">
        <label htmlFor={id} className="block text-[20px] leading-6 font-semibold">
          {label}
        </label>
        <div className="mt-3 flex gap-0.5">
          <input
            id={id}
            type={shown ? "text" : "password"}
            value={password}
            autoComplete="new-password"
            autoCapitalize="none"
            spellCheck={false}
            aria-describedby={`${id}-time ${id}-advice`}
            onChange={(event) => change(event.target.value)}
            onKeyUp={(event) => setCaps(event.getModifierState("CapsLock"))}
            className={`h-16 w-full min-w-0 bg-white px-4 text-[24px] font-semibold text-[#10241D] ${FOCUS}`}
          />
          <button type="button" aria-pressed={shown} onClick={() => setShown(!shown)} className={`h-16 w-24 shrink-0 bg-[#D5E6B8] text-[18px] font-semibold text-[#10241D] hover:bg-white ${FOCUS}`}>
            {shown ? "Hide" : "Show"}
          </button>
        </div>
        <p role="status" className="min-h-7 pt-1.5 text-[16px] leading-5 text-[#F4A3B5]">
          {caps ? "Caps Lock is on." : ""}
        </p>

        <div className="flex min-h-[92px] flex-wrap items-start gap-x-1.5 gap-y-3" aria-hidden="true">
          {pieces.map((piece) => {
            const good = piece.kind === "random";
            return (
              <div key={`${piece.from}-${piece.kind}`} className="max-w-full">
                <div className="flex flex-wrap gap-0.5">
                  {[...password.slice(piece.from, piece.to)].map((letter, i) => (
                    <span key={i} className={`grid h-12 w-8 place-items-center text-[22px] leading-none font-bold text-[#10241D] ${good ? "bg-[#D5E6B8]" : "bg-[#F4A3B5]"}`}>
                      {shown ? letter : <i className={`size-2.5 ${good ? "bg-[#10241D]" : "rotate-45 bg-[#10241D]"}`} />}
                    </span>
                  ))}
                </div>
                <p className={`pt-1.5 text-[16px] leading-5 ${good ? "text-[#D5E6B8]" : "text-[#F4A3B5]"}`}>{piece.kind}</p>
              </div>
            );
          })}
          {!password && Array.from({ length: 12 }, (_, i) => <span key={i} className="h-12 w-8 border-2 border-[#D5E6B8]/50" />)}
        </div>

        <p id={`${id}-time`} aria-live="polite" className="mt-6 text-[clamp(30px,8.4cqw,60px)] leading-[1.02] font-bold tracking-[-0.02em] [text-wrap:balance]">
          {!password ? "Type something to test it" : strong && time === "centuries" ? "Would hold for centuries" : `Guessed in ${time}`}
        </p>
        <p id={`${id}-advice`} className="mt-3 min-h-[3.2em] max-w-[56ch] text-[19px] leading-[1.4]">
          {advice}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={() => {
              change(invent());
              setShown(true);
            }}
            className={`h-14 bg-[#F4A3B5] px-5 text-[19px] font-semibold text-[#10241D] hover:bg-white ${FOCUS}`}
          >
            Make one I can remember
          </button>
          <p className="max-w-[36ch] text-[16px] leading-5 text-[#D5E6B8]">An estimate, at {speed.toLocaleString("en")} guesses a second. Nothing leaves this page.</p>
        </div>
      </div>
    </section>
  );
}
