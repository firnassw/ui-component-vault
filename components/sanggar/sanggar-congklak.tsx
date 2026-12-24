// Sanggar Congklak: the Indonesian mancala game with an opponent that thinks ahead. 98 shells sow one by
// one, land in a filled hole and keep going, end in your store and you go again. Turns upright when narrow.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

export type SanggarCongklakProps = {
  /** How many turns the opponent looks ahead, 1 to 5. */
  level?: number;
  seedsPerHole?: number;
  onEnd?: (yours: number, theirs: number) => void;
};

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F7FBF8]";

// Holes 0 to 6 are yours, 7 is your store, 8 to 14 are theirs, 15 is their store.
type Player = 0 | 1;
const store = (player: Player) => player * 8 + 7;
const holes = (player: Player) => Array.from({ length: 7 }, (_, i) => player * 8 + i);
const mine = (player: Player, hole: number) => Math.floor(hole / 8) === player && hole % 8 !== 7;

type Move = { board: number[]; again: boolean; last: number; captured: number; path: { take?: number; put?: number }[] };

function sow(start: number[], player: Player, from: number): Move {
  const board = [...start];
  const path: Move["path"] = [{ take: from }];
  let hand = board[from];
  let hole = from;
  board[from] = 0;
  while (hand > 0) {
    hole = (hole + 1) % 16;
    if (hole === store(player === 0 ? 1 : 0)) hole = (hole + 1) % 16;
    board[hole]++;
    hand--;
    path.push({ put: hole });
    if (hand === 0 && hole % 8 !== 7 && board[hole] > 1) {
      hand = board[hole];
      board[hole] = 0;
      path.push({ take: hole });
    }
  }
  const opposite = 14 - hole;
  let captured = 0;
  if (mine(player, hole) && board[opposite] > 0) {
    captured = board[opposite] + 1;
    board[store(player)] += captured;
    board[hole] = board[opposite] = 0;
    path.push({ take: hole }, { take: opposite }, ...Array.from({ length: captured }, () => ({ put: store(player) })));
  }
  return { board, again: hole === store(player), last: hole, captured, path };
}
const playable = (board: number[], player: Player) => holes(player).filter((hole) => board[hole] > 0);

/** Alpha-beta search. The score is the lead of the opponent, player 1. */
function search(board: number[], player: Player, depth: number, low = -Infinity, high = Infinity): number {
  const moves = playable(board, player);
  if (!depth || !moves.length) return board[15] - board[7];
  let best = player ? -Infinity : Infinity;
  for (const hole of moves) {
    const next = sow(board, player, hole);
    const score = search(next.board, next.again ? player : player ? 0 : 1, depth - 1, low, high);
    if (player) low = best = Math.max(best, score);
    else high = best = Math.min(best, score);
    if (low >= high) break;
  }
  return best;
}
const choose = (board: number[], depth: number) =>
  playable(board, 1)
    .map((hole) => {
      const next = sow(board, 1, hole);
      return { hole, score: search(next.board, next.again ? 1 : 0, depth - 1) };
    })
    .toSorted((a, b) => b.score - a.score)[0]?.hole;

// Hole centres on a board 100 units long and 34 units across.
const centre = (hole: number): [number, number] => (hole === 7 ? [92.6, 17] : hole === 15 ? [7.4, 17] : hole < 7 ? [19 + hole * 10.33, 25.4] : [19 + (14 - hole) * 10.33, 8.6]);

export default function SanggarCongklak({ level = 4, seedsPerHole = 7, onEnd }: SanggarCongklakProps) {
  const deal = () => Array.from({ length: 16 }, (_, hole) => (hole % 8 === 7 ? [] : Array.from({ length: seedsPerHole }, (_, i) => (hole > 7 ? hole - 1 : hole) * seedsPerHole + i)));
  const [shells, setShells] = useState<number[][]>(deal);
  const [turn, setTurn] = useState<Player>(0);
  const [moving, setMoving] = useState(false);
  const [aim, setAim] = useState<number | null>(null);
  const [news, setNews] = useState("Pick one of your seven holes to start.");
  const [fast, setFast] = useState(false);
  const speed = useRef(110);
  const timer = useRef(0);

  const board = useMemo(() => shells.map((pile) => pile.length), [shells]);
  const over = !moving && (!playable(board, 0).length || !playable(board, 1).length);
  const yours = board[7] + (over ? holes(0).reduce((sum, hole) => sum + board[hole], 0) : 0);
  const theirs = board[15] + (over ? holes(1).reduce((sum, hole) => sum + board[hole], 0) : 0);
  const preview = aim !== null && !moving && turn === 0 && board[aim] ? sow(board, 0, aim) : null;

  const play = (player: Player, hole: number) => {
    const move = sow(board, player, hole);
    const piles = shells.map((pile) => [...pile]);
    const hand: number[] = [];
    let step = 0;
    setMoving(true);
    setAim(null);
    const next = () => {
      const { take, put } = move.path[step++];
      if (take !== undefined) hand.push(...piles[take].splice(0));
      if (put !== undefined) piles[put].push(hand.shift()!);
      setShells(piles.map((pile) => [...pile]));
      if (step < move.path.length) {
        timer.current = window.setTimeout(next, take !== undefined ? speed.current * 1.8 : speed.current);
        return;
      }
      setMoving(false);
      setTurn(move.again ? player : player ? 0 : 1);
      const who = player ? "The house" : "You";
      setNews(
        move.captured ? `${who} captured ${move.captured} shells from across the board.`
          : move.again ? (player ? "The house ended in its store and goes again." : "Last shell in your store. Go again.")
            : player ? "Your turn." : "An empty hole ends your turn.",
      );
      const left = move.board;
      if (!playable(left, 0).length || !playable(left, 1).length) {
        const sum = (side: Player) => left[store(side)] + holes(side).reduce((total, hole) => total + left[hole], 0);
        onEnd?.(sum(0), sum(1));
      }
    };
    next();
  };

  const opponent = useRef(() => {});
  useEffect(() => {
    opponent.current = () => {
      const hole = choose(board, Math.min(5, Math.max(1, level)));
      if (hole !== undefined) play(1, hole);
    };
  });
  useEffect(() => {
    if (turn !== 1 || moving || over) return;
    const wait = setTimeout(() => opponent.current(), 750);
    return () => clearTimeout(wait);
  }, [turn, moving, over]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const place = (hole: number) => {
    const [x, y] = centre(hole);
    // Upright boards put your holes on the right and your store at the bottom.
    return { "--x": x, "--y": y, "--u": y, "--v": x } as CSSProperties;
  };
  const SPOT = "absolute left-[calc(var(--u)/34*100%)] top-[calc(var(--v)*1%)] @2xl:left-[calc(var(--x)*1%)] @2xl:top-[calc(var(--y)/34*100%)]";
  const said = over ? (yours === theirs ? "A draw." : yours > theirs ? "You win." : "The house wins.") : preview ? (preview.again ? "That lands in your store. You would go again." : preview.captured ? `That captures ${preview.captured} shells.` : `That ends in ${mine(0, preview.last) ? "your" : "their"} empty hole.`) : news;

  return (
    <section className="@container bg-[#8FCFC0] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto max-w-[1180px] px-4 py-6 @md:px-6 @4xl:py-9">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <p aria-live="polite" style={{ fontFamily: DISPLAY }} className="min-h-[2lh] max-w-[24ch] flex-1 basis-[280px] text-[26px] leading-[1.12] text-balance @3xl:text-4xl">{said}</p>
          <p className="flex items-baseline gap-5 text-lg">
            <span>You <strong style={{ fontFamily: DISPLAY }} className="text-4xl font-normal">{yours}</strong></span>
            <span>House <strong style={{ fontFamily: DISPLAY }} className="text-4xl font-normal">{theirs}</strong></span>
          </p>
        </div>

        <div className="relative mx-auto mt-5 aspect-[34/100] w-full max-w-[250px] rounded-[90px] bg-[#B8281F] shadow-[inset_0_0_0_6px_#F4A91F,inset_0_-14px_0_6px_#8E1B14] @2xl:aspect-[100/34] @2xl:max-w-none @2xl:rounded-[14cqw] @2xl:shadow-[inset_0_0_0_7px_#F4A91F,inset_0_-20px_0_7px_#8E1B14]">
          {board.map((count, hole) => {
            const own = mine(0, hole);
            const isStore = hole % 8 === 7;
            const active = own && turn === 0 && !moving && !over && count > 0;
            const look = `${SPOT} -translate-1/2 rounded-full bg-[#5F100B] shadow-[inset_0_7px_10px_rgba(20,4,2,0.65)] ${isStore ? "h-[8.4%] w-[58%] @2xl:h-[62%] @2xl:w-[10.6%]" : "aspect-square w-[25%] @2xl:w-[8.7%]"} ${preview?.last === hole ? "outline-4 outline-offset-2 outline-[#F4A91F]" : ""}`;
            return isStore ? (
              <span key={hole} style={place(hole)} className={look} />
            ) : own ? (
              <button
                key={hole}
                type="button"
                aria-disabled={!active}
                aria-label={`Your hole ${hole + 1}, ${count} shells`}
                onClick={() => active && play(0, hole)}
                onPointerEnter={() => setAim(hole)}
                onPointerLeave={() => setAim(null)}
                onFocus={() => setAim(hole)}
                onBlur={() => setAim(null)}
                style={place(hole)}
                className={`${look} ${FOCUS} ${active ? "cursor-pointer hover:bg-[#2A140C]" : "cursor-not-allowed"}`}
              />
            ) : (
              <span key={hole} role="img" aria-label={`House hole ${15 - hole}, ${count} shells`} style={place(hole)} className={look} />
            );
          })}
          {shells.flatMap((pile, hole) =>
            pile.map((id, i) => {
              // Each shell keeps its own angle and settles on a loose spiral inside the hole.
              const turnBy = i * 2.39996 + hole;
              const isStore = hole % 8 === 7;
              const reach = isStore ? Math.sqrt((i + 0.5) / 49) : Math.min(1, Math.sqrt((i + 0.4) / 13));
              const dx = Math.cos(turnBy) * reach * (isStore ? 3.6 : 2.9);
              const dy = Math.sin(turnBy) * reach * (isStore ? 8.4 : 2.9);
              const [x, y] = centre(hole);
              return { id, x: x + dx, y: y + dy, u: y + (isStore ? dy : dx), v: x + (isStore ? dx * 0.9 : dy) };
            }),
          )
            .toSorted((a, b) => a.id - b.id)
            .map(({ id, x, y, u, v }) => (
              <span
                key={id}
                aria-hidden="true"
                style={{ "--x": x, "--y": y, "--u": u, "--v": v, rotate: `${(id * 47) % 180}deg` } as CSSProperties}
                className={`${SPOT} pointer-events-none h-[1.55%] w-[6.8%] -translate-1/2 rounded-full border border-[#C9B8A0] bg-[linear-gradient(to_bottom,#FFFFFF_38%,#5C3D30_38%,#5C3D30_52%,#EFE3CF_52%)] transition-[left,top] duration-150 motion-reduce:transition-none @2xl:h-[4.7%] @2xl:w-[2.35%]`}
              />
            ))}
          {board.map((count, hole) => (
            <span key={hole} aria-hidden="true" style={place(hole)} className={`${SPOT} pointer-events-none -translate-1/2`}>
              <span className={`block text-[15px] font-bold text-[#F7FBF8] tabular-nums @2xl:translate-x-0 @3xl:text-lg ${hole % 8 === 7 ? "hidden" : hole < 7 ? "translate-x-[38px] @2xl:translate-y-[6cqw]" : "-translate-x-[38px] @2xl:-translate-y-[6cqw]"}`}>{count}</span>
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6">
          <p className="text-[17px]">{over ? "Every shell is home." : turn === 0 ? "Yours: the seven holes on your side, sown towards your store." : "The house is playing."}</p>
          <span className="flex gap-6">
            <button
              type="button"
              aria-pressed={fast}
              onClick={() => {
                setFast(!fast);
                speed.current = fast ? 110 : 30;
              }}
              className="min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-3 focus-visible:outline-[#2A140C]"
            >
              {fast ? "Sow slowly" : "Sow faster"}
            </button>
            <button
              type="button"
              onClick={() => {
                clearTimeout(timer.current);
                setShells(deal());
                setTurn(0);
                setMoving(false);
                setNews("Pick one of your seven holes to start.");
              }}
              className="min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-3 focus-visible:outline-[#2A140C]"
            >
              New game
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
