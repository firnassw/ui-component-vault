// Tegel Combobox: pick several things from a long list by typing, even with typos. The list lives in the
// top layer, so nothing can clip it, and it opens upwards when there is no room below.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

export type TilePattern = { name: string; words: string; base: string; parts: [fill: string, path: string][] };
export type TegelComboboxProps = {
  label?: string;
  options?: TilePattern[];
  defaultChosen?: string[];
  max?: number;
  onChange?: (names: string[]) => void;
};
type Match = { option: TilePattern; cost: number; from: number; to: number; typo?: boolean };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F4A3B5]";
const [G, P, L, W, I] = ["#14523F", "#F4A3B5", "#D5E6B8", "#FFFFFF", "#10241D"];
const SHAPE = {
  petals: "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z",
  corners: "M0 0H11A11 11 0 0 1 0 11ZM40 0V11A11 11 0 0 1 29 0ZM40 40H29A11 11 0 0 1 40 29ZM0 40V29A11 11 0 0 1 11 40Z",
  star: "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z",
  lens: "M0 0Q20 0 20 20Q0 20 0 0ZM40 0Q40 20 20 20Q20 0 40 0ZM40 40Q20 40 20 20Q40 20 40 40ZM0 40Q0 20 20 20Q20 40 0 40Z",
  diamond: "M20 0L40 20L20 40L0 20Z",
  small: "M20 11L29 20L20 29L11 20Z",
  fan: "M0 0H40A40 40 0 0 1 0 40Z",
  fan2: "M0 0H26A26 26 0 0 1 0 26Z",
  fan3: "M0 0H12A12 12 0 0 1 0 12Z",
  bands: "M13 0H27A27 27 0 0 1 0 27V13A13 13 0 0 0 13 0ZM40 13V27A13 13 0 0 0 27 40H13A27 27 0 0 1 40 13Z",
  lotus: "M20 0C21 12 28 19 40 20C28 21 21 28 20 40C19 28 12 21 0 20C12 19 19 12 20 0Z",
  checks: "M0 0H20V20H0ZM20 20H40V40H20Z",
  teeth: "M0 40L10 12L20 40ZM20 40L30 12L40 40ZM0 0H40V6H0Z",
  cross: "M14 0H26V14H40V26H26V40H14V26H0V14H14Z",
  stripes: "M0 4H40V10H0ZM0 17H40V23H0ZM0 30H40V36H0Z",
  scales: "M0 0A20 20 0 0 0 40 0ZM0 40V20A20 20 0 0 0 20 40ZM40 40V20A20 20 0 0 1 20 40Z",
};
const PATTERNS: TilePattern[] = [
  { name: "Melati", words: "jasmine flower", base: G, parts: [[L, SHAPE.corners], [P, SHAPE.petals]] },
  { name: "Bintang", words: "star", base: P, parts: [[G, SHAPE.star], [W, SHAPE.small]] },
  { name: "Ceplok", words: "round petals", base: W, parts: [[G, SHAPE.lens]] },
  { name: "Wajik", words: "diamond", base: L, parts: [[G, SHAPE.diamond], [P, SHAPE.small]] },
  { name: "Kipas", words: "fan", base: L, parts: [[G, SHAPE.fan], [P, SHAPE.fan2], [G, SHAPE.fan3]] },
  { name: "Ombak", words: "wave", base: W, parts: [[P, SHAPE.bands]] },
  { name: "Teratai", words: "lotus flower", base: P, parts: [[W, SHAPE.corners], [G, SHAPE.lotus]] },
  { name: "Tumpal", words: "triangle border", base: W, parts: [[G, SHAPE.teeth]] },
  { name: "Papan", words: "checkerboard", base: W, parts: [[I, SHAPE.checks]] },
  { name: "Cengkih", words: "clove", base: G, parts: [[L, SHAPE.lotus], [P, SHAPE.small]] },
  { name: "Palang", words: "cross", base: L, parts: [[P, SHAPE.cross], [G, SHAPE.small]] },
  { name: "Lurik", words: "stripe", base: P, parts: [[W, SHAPE.stripes]] },
  { name: "Sisik", words: "fish scale", base: G, parts: [[L, SHAPE.scales]] },
  { name: "Kawung", words: "palm fruit", base: I, parts: [[L, SHAPE.lens], [P, SHAPE.small]] },
  { name: "Jendela", words: "window", base: G, parts: [[W, SHAPE.checks], [P, SHAPE.small]] },
  { name: "Matahari", words: "sun flower", base: L, parts: [[P, SHAPE.star], [G, SHAPE.petals]] },
  { name: "Layangan", words: "kite", base: P, parts: [[L, SHAPE.diamond], [G, SHAPE.lotus]] },
  { name: "Gelang", words: "bracelet ring", base: L, parts: [[G, SHAPE.bands], [P, SHAPE.small]] },
];

/** Finds the query inside a word and forgives a typo or two. A lower cost is a better match. */
function find(query: string, text: string) {
  const word = text.toLowerCase();
  const exact = word.indexOf(query);
  if (exact >= 0) return { cost: exact === 0 ? 0 : 0.5, from: exact, to: exact + query.length };
  const allowed = query.length < 3 ? 0 : query.length < 6 ? 1 : 2;
  // Edit distance that may begin and end anywhere in the word, counting swapped letters as one slip.
  const cost = [Array<number>(word.length + 1).fill(0)];
  const from = [cost[0].map((_, j) => j)];
  for (let i = 1; i <= query.length; i++) {
    cost.push([i]);
    from.push([0]);
    for (let j = 1; j <= word.length; j++) {
      const ways: [number, number][] = [
        [cost[i - 1][j - 1] + (query[i - 1] === word[j - 1] ? 0 : 1), from[i - 1][j - 1]],
        [cost[i - 1][j] + 1, from[i - 1][j]],
        [cost[i][j - 1] + 1, from[i][j - 1]],
      ];
      if (i > 1 && j > 1 && query[i - 1] === word[j - 2] && query[i - 2] === word[j - 1]) ways.push([cost[i - 2][j - 2] + 1, from[i - 2][j - 2]]);
      [cost[i][j], from[i][j]] = ways.reduce((a, b) => (b[0] < a[0] ? b : a));
    }
  }
  const last = cost[query.length];
  const errors = Math.min(...last);
  const to = last.indexOf(errors);
  return allowed && errors <= allowed ? { cost: 1 + errors, from: from[query.length][to], to, typo: true } : null;
}

function Tile({ tile, className = "" }: { tile: TilePattern; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`block shrink-0 ${className}`} style={{ background: tile.base }} aria-hidden="true">
      {tile.parts.map(([fill, path], i) => (
        <path key={i} fill={fill} d={path} />
      ))}
    </svg>
  );
}

export default function TegelCombobox({ label = "Patterns for this floor", options = PATTERNS, defaultChosen = ["Melati", "Ceplok", "Bintang"], max = 6, onChange }: TegelComboboxProps) {
  const [chosen, setChosen] = useState(defaultChosen);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [doomed, setDoomed] = useState(false);
  const [news, setNews] = useState("");
  const field = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  const query = text.trim().toLowerCase();
  const matches = useMemo<Match[]>(() => {
    if (!query) return options.map((option) => ({ option, cost: 0, from: 0, to: 0 }));
    return options
      .flatMap((option) => {
        const name = find(query, option.name);
        const words = find(query, option.words);
        if (name && (!words || name.cost <= words.cost + 2)) return [{ option, ...name }];
        return words ? [{ option, ...words, cost: words.cost + 2, from: 0, to: 0 }] : [];
      })
      .sort((a, b) => a.cost - b.cost);
  }, [query, options]);
  const guess = matches.length > 0 && matches.every((match) => match.typo);
  const tiles = chosen.flatMap((name) => options.find((option) => option.name === name) ?? []);

  useLayoutEffect(() => {
    const panel = list.current!;
    if (!open) {
      if (panel.matches(":popover-open")) panel.hidePopover();
      return;
    }
    const place = () => {
      const box = field.current!.getBoundingClientRect();
      const below = innerHeight - box.bottom - 12;
      const up = below < 240 && box.top > below;
      Object.assign(panel.style, {
        left: `${box.left}px`,
        width: `${box.width}px`,
        maxHeight: `${Math.min(348, Math.max(160, up ? box.top - 12 : below))}px`,
        top: up ? "auto" : `${box.bottom + 2}px`,
        bottom: up ? `${innerHeight - box.top + 2}px` : "auto",
      });
    };
    panel.showPopover();
    place();
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    return () => {
      removeEventListener("scroll", place, true);
      removeEventListener("resize", place);
    };
  }, [open, chosen]);
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, id]);

  const save = (next: string[], said: string) => {
    setChosen(next);
    setNews(said);
    setDoomed(false);
    onChange?.(next);
  };
  const toggle = (option: TilePattern) => {
    if (chosen.includes(option.name)) save(chosen.filter((name) => name !== option.name), `${option.name} removed`);
    else if (chosen.length >= max) return setNews(`${max} patterns is the most for one floor. Remove one first.`);
    else save([...chosen, option.name], `${option.name} added`);
    setText("");
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = matches.length;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setOpen(true);
      else if (count) setActive((active + (event.key === "ArrowDown" ? 1 : count - 1)) % count);
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (matches[active]) toggle(matches[active].option);
    } else if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
    } else if (event.key === "Backspace" && !text && chosen.length) {
      // The first press marks the last one, the second removes it. No surprises while holding the key.
      if (event.repeat) return;
      if (doomed) save(chosen.slice(0, -1), `${chosen.at(-1)} removed`);
      else setDoomed(true);
    } else if (event.key !== "Shift") setDoomed(false);
  };

  return (
    <section style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-9">
        <label htmlFor={`${id}-input`} className="block text-[20px] leading-6 font-semibold">
          {label}
        </label>
        <div
          ref={field}
          onPointerDown={(event) => {
            if (event.target !== input.current && !(event.target as Element).closest("button")) {
              event.preventDefault();
              input.current?.focus();
              setOpen(true);
            }
          }}
          className="mt-3 flex min-h-16 cursor-text flex-wrap gap-1 bg-white p-2 text-[#10241D] focus-within:shadow-[0_0_0_4px_#F4A3B5]"
        >
          {tiles.map((tile, i) => {
            const marked = doomed && i === tiles.length - 1;
            return (
              <span key={tile.name} className={`flex h-12 items-center gap-2.5 text-[18px] font-semibold ${marked ? "bg-[#B3202C] text-white" : "bg-[#D5E6B8]"}`}>
                <Tile tile={tile} className="size-12" />
                {tile.name}
                <button
                  type="button"
                  aria-label={`Remove ${tile.name}`}
                  onClick={() => {
                    save(chosen.filter((name) => name !== tile.name), `${tile.name} removed`);
                    input.current?.focus();
                  }}
                  className="grid size-11 place-items-center outline-offset-[-4px] hover:bg-[#10241D] hover:text-white focus-visible:outline-3 focus-visible:outline-[#14523F]"
                >
                  <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                    <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="2.4" />
                  </svg>
                </button>
              </span>
            );
          })}
          <input
            ref={input}
            id={`${id}-input`}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={open && matches[active] ? `${id}-${active}` : undefined}
            value={text}
            autoComplete="off"
            spellCheck={false}
            placeholder={chosen.length ? "Add another" : "Type a name, a shape or a flower"}
            onChange={(event) => {
              setText(event.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onBlur={() => {
              setOpen(false);
              setDoomed(false);
            }}
            onKeyDown={keys}
            className="h-12 min-w-32 flex-1 bg-transparent px-2 text-[20px] outline-none placeholder:text-[#4A5C54]"
          />
        </div>

        <div
          ref={list}
          id={`${id}-list`}
          popover="manual"
          role="listbox"
          aria-label={label}
          aria-multiselectable="true"
          onPointerDown={(event) => event.preventDefault()}
          style={TYPE}
          className="inset-auto m-0 overflow-y-auto overscroll-contain border-0 bg-white p-0 text-[#10241D] shadow-[0_12px_32px_#10241D55]"
        >
          {guess && <p className="bg-[#F4A3B5] px-3 py-2 text-[16px] leading-5">Nothing is called "{text.trim()}". These are close.</p>}
          {matches.map(({ option, from, to }, i) => {
            const on = chosen.includes(option.name);
            return (
              <div
                key={option.name}
                id={`${id}-${i}`}
                role="option"
                aria-selected={on}
                onClick={() => toggle(option)}
                onPointerMove={() => setActive(i)}
                className={`flex h-14 cursor-pointer items-center gap-3 border-b-2 border-[#EEF3E4] pr-4 text-[19px] ${i === active ? "bg-[#D5E6B8]" : ""}`}
              >
                <Tile tile={option} className="size-[54px]" />
                <span className="font-semibold">
                  {option.name.slice(0, from)}
                  <mark className="bg-[#F4A3B5] text-inherit">{option.name.slice(from, to)}</mark>
                  {option.name.slice(to)}
                </span>
                <span className="truncate text-[17px] text-[#3B4F46]">{option.words}</span>
                <span className={`ml-auto grid size-6 shrink-0 place-items-center border-2 border-[#14523F] ${on ? "bg-[#14523F]" : ""}`}>
                  {on && (
                    <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden="true">
                      <path d="M1 6.5L4.5 10L11 2" stroke="#fff" strokeWidth="2.4" fill="none" />
                    </svg>
                  )}
                </span>
              </div>
            );
          })}
          {!matches.length && <p className="px-4 py-5 text-[18px] leading-6">No pattern sounds like "{text.trim()}". Try a shape, such as star or wave.</p>}
        </div>

        <p role="status" className="min-h-8 pt-2 text-[16px] leading-5 text-[#D5E6B8]">
          {news || `${chosen.length} of ${max} patterns chosen, laid in turn`}
        </p>
        <div className="mt-2 grid grid-cols-8 gap-0.5" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => {
            const tile = tiles[((i % 8) + Math.floor(i / 8)) % tiles.length];
            return tile ? <Tile key={i} tile={tile} className="w-full" /> : <i key={i} className="aspect-square border-2 border-[#D5E6B8]/30" />;
          })}
        </div>
        <button type="button" onClick={() => save([], "All patterns removed")} disabled={!chosen.length} className={`mt-4 h-11 text-[17px] font-semibold underline decoration-2 underline-offset-4 hover:text-[#F4A3B5] disabled:opacity-50 ${FOCUS}`}>
          Start again
        </button>
      </div>
    </section>
  );
}
