// Tegel Accordion: questions you can search without opening them one by one. Matches open by themselves and are
// marked, and the browser's own Find (Ctrl F) can reach closed answers too.
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type Question = { ask: string; answer: string };
export type TegelAccordionProps = { title?: string; questions?: Question[]; /** Number of the question that starts open, or -1 for none. */ defaultOpen?: number };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-4px] focus-visible:outline-[#10241D]";
const QUESTIONS: Question[] = [
  { ask: "What can I mop with?", answer: "Water and a little neutral soap. Keep vinegar, lime juice and bathroom cleaner away from the floor. They are acid, and acid eats cement." },
  { ask: "Why are there white patches on new tiles?", answer: "That is salt, carried up by water as the floor dries. It is harmless and fades over the first months. Wipe it with a damp cloth and give it time." },
  { ask: "Do the tiles need a sealer?", answer: "Yes. Cement is full of tiny holes, so an unsealed tile drinks coffee and oil. Seal before grouting, and again when a drop of water no longer stays round on top." },
  { ask: "Can I use them outdoors?", answer: "Under a roof, yes. A covered veranda is what they were made for. In full sun and rain the colours fade and the surface wears faster." },
  { ask: "Two tiles are not the same shade. Is that a mistake?", answer: "No. Each tile is coloured and pressed by hand. Take tiles from several boxes while you lay them, so the small differences spread over the whole floor." },
];

/** Splits text around every place where the search words appear. */
function mark(text: string, words: string[]): ReactNode {
  if (!words.length) return text;
  const safe = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return text.split(new RegExp(`(${safe})`, "gi")).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="bg-[#14523F] text-white">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Four quarter circles that face the corners when closed and turn to make one circle when open. */
function Sign({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 80 80" className="size-12 shrink-0 @2xl:size-14" aria-hidden="true">
      {[0, 1, 2, 3].map((corner) => (
        <g key={corner} transform={`rotate(${corner * 90} 40 40)`}>
          <path d="M0 0H39V39H0Z" fill="#14523F" />
          <path
            d="M0 0H30A30 30 0 0 1 0 30Z"
            fill={open ? "#F4A3B5" : "#D5E6B8"}
            className="transition-[transform,fill] duration-400 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none"
            style={{ transform: open ? "rotate(180deg)" : "none", transformOrigin: "19.5px 19.5px" }}
          />
        </g>
      ))}
    </svg>
  );
}

function Answer({ open, id, labelledBy, onFound, children }: { open: boolean; id: string; labelledBy: string; onFound: () => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const found = useRef(onFound);
  useEffect(() => {
    found.current = onFound;
  });
  useLayoutEffect(() => {
    const node = box.current!;
    // "until-found" keeps a closed answer searchable. Browsers without it simply hide the answer.
    const close = () => node.setAttribute("hidden", "until-found");
    const still = first.current || matchMedia("(prefers-reduced-motion: reduce)").matches;
    first.current = false;
    if (open) node.removeAttribute("hidden");
    if (still) {
      if (!open) close();
      return;
    }
    const height = `${node.scrollHeight}px`;
    const move = node.animate([{ height: open ? "0px" : height }, { height: open ? height : "0px" }], { duration: open ? 320 : 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    if (!open) move.onfinish = close;
    return () => move.cancel();
  }, [open]);
  useEffect(() => {
    const node = box.current!;
    const reveal = () => found.current();
    node.addEventListener("beforematch", reveal);
    return () => node.removeEventListener("beforematch", reveal);
  }, []);
  return (
    <div ref={box} id={id} role="region" aria-labelledby={labelledBy} className="overflow-hidden">
      {children}
    </div>
  );
}

export default function TegelAccordion({ title = "Living with cement tiles", questions = QUESTIONS, defaultOpen = 0 }: TegelAccordionProps) {
  const [open, setOpen] = useState<number[]>(defaultOpen < 0 ? [] : [defaultOpen]);
  const [text, setText] = useState("");
  const id = useId();

  const words = text.toLowerCase().split(/\s+/).filter((word) => word.length > 1);
  const hits = questions.map(({ ask, answer }) => {
    const all = `${ask} ${answer}`.toLowerCase();
    return words.every((word) => all.includes(word)) ? words.reduce((sum, word) => sum + all.split(word).length - 1, 0) : 0;
  });
  const searching = words.length > 0;
  const count = hits.filter(Boolean).length;
  const toggle = (index: number) => setOpen((now) => (now.includes(index) ? now.filter((other) => other !== index) : [...now, index]));
  const search = (next: string) => {
    setText(next);
    const list = next.toLowerCase().split(/\s+/).filter((word) => word.length > 1);
    if (list.length) setOpen(questions.flatMap(({ ask, answer }, i) => (list.every((word) => `${ask} ${answer}`.toLowerCase().includes(word)) ? [i] : [])));
  };

  return (
    <section style={TYPE} className="@container w-full bg-[#F4A3B5] text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <div className="grid items-end gap-x-8 gap-y-4 @2xl:grid-cols-[1fr_270px]">
          <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em] [text-wrap:balance]">{title}</h2>
          <div>
            <label htmlFor={`${id}-find`} className="block text-[17px] leading-6 font-semibold">
              Search the answers
            </label>
            <input
              id={`${id}-find`}
              type="search"
              value={text}
              placeholder="acid, sun, coffee"
              onChange={(event) => search(event.target.value)}
              onKeyDown={(event) => event.key === "Escape" && text && (event.stopPropagation(), search(""))}
              className="mt-1.5 h-12 w-full bg-white px-3 text-[19px] outline-none placeholder:text-[#4A5C54] focus-visible:shadow-[0_0_0_3px_#10241D]"
            />
          </div>
        </div>
        <p role="status" className="min-h-9 pt-3 text-[17px] leading-6">
          {searching ? (count ? `Found in ${count} of ${questions.length} answers` : `Nothing about "${text.trim()}" here. Ask the workshop.`) : ""}
        </p>
        <div className="grid gap-0.5">
          {questions.map(({ ask, answer }, i) => {
            const on = open.includes(i);
            const dim = searching && !hits[i];
            return (
              <div key={ask} className={`bg-white transition-opacity motion-reduce:transition-none ${dim ? "opacity-55" : ""}`}>
                <h3>
                  <button
                    id={`${id}-ask-${i}`}
                    type="button"
                    aria-expanded={on}
                    aria-controls={`${id}-answer-${i}`}
                    onClick={() => toggle(i)}
                    className={`flex w-full items-center gap-4 pr-4 text-left hover:bg-[#EDF3E1] ${FOCUS}`}
                  >
                    <Sign open={on} />
                    <span className="flex-1 py-2 text-[20px] leading-6 font-semibold @2xl:text-[22px]">{mark(ask, words)}</span>
                    {searching && hits[i] > 0 && <span className="text-[17px] tabular-nums">{hits[i]}</span>}
                  </button>
                </h3>
                <Answer open={on} id={`${id}-answer-${i}`} labelledBy={`${id}-ask-${i}`} onFound={() => setOpen((now) => (now.includes(i) ? now : [...now, i]))}>
                  <p className="max-w-[62ch] px-4 pt-2 pb-5 text-[18px] leading-[1.5] @2xl:pr-8 @2xl:pl-[72px]">{mark(answer, words)}</p>
                </Answer>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
