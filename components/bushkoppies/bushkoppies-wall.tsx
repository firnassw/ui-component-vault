// Wall — rebuild bersih (clean room) dari section penutup (06) Bushkoppies; tile placeholder, tanpa aset asli.
// Mirip aslinya: headline besar lalu dinding tile berwarna yang bisa digeser horizontal, label drag to explore.

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export type BushkoppiesWallTile = {
  label: string;
  gradient: string;
  tall?: boolean;
};

export type BushkoppiesWallProps = {
  index?: string;
  sectionLabel?: string;
  headline?: string;
  dragLabel?: string;
  tiles?: BushkoppiesWallTile[];
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

const DEFAULT_TILES: BushkoppiesWallTile[] = [
  { label: "Match day", gradient: "linear-gradient(160deg,#F96D3D,#E4B21F)", tall: true },
  { label: "Away end", gradient: "linear-gradient(160deg,#2E64F8,#161615)" },
  { label: "Kit launch", gradient: "linear-gradient(160deg,#E9E8CF,#8A8A7E)" },
  { label: "Derby week", gradient: "linear-gradient(160deg,#161615,#F96D3D)", tall: true },
  { label: "Home crowd", gradient: "linear-gradient(160deg,#E4B21F,#F96D3D)" },
  { label: "Final whistle", gradient: "linear-gradient(160deg,#2E64F8,#E4B21F)" },
  { label: "Terrace talk", gradient: "linear-gradient(160deg,#8A8A7E,#161615)", tall: true },
  { label: "Champions", gradient: "linear-gradient(160deg,#F96D3D,#2E64F8)" },
];

export default function BushkoppiesWall({
  index = "06",
  sectionLabel = "The wall",
  headline = "Proof is in the play.",
  dragLabel = "Drag to explore",
  tiles = DEFAULT_TILES,
}: BushkoppiesWallProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startScroll: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#161615] py-16 text-[#FFFEE2] sm:py-24"
    >
      <div className="px-[clamp(16px,2.4vw,40px)]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-[#FFFEE2] pt-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
            ({index}) <span className="ml-2 text-[#E4B21F]">{sectionLabel}</span>
          </p>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A8A7E]">
            <MoveHorizontal className="h-4 w-4 text-[#F96D3D]" />
            {dragLabel}
          </p>
        </div>
        <h2
          style={{ fontFamily: DISPLAY }}
          className="mt-6 text-[clamp(56px,10.5vw,148px)] font-bold uppercase leading-[0.85] tracking-tight"
        >
          {headline}
        </h2>
      </div>

      <div
        ref={scroller}
        role="region"
        aria-label={sectionLabel}
        className={`mt-12 flex gap-4 overflow-x-auto px-[clamp(16px,2.4vw,40px)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        onPointerDown={(e) => {
          drag.current = { startX: e.clientX, startScroll: scroller.current?.scrollLeft ?? 0 };
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (!drag.current || !scroller.current) return;
          scroller.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
        }}
        onPointerUp={() => {
          drag.current = null;
          setDragging(false);
        }}
        onPointerLeave={() => {
          drag.current = null;
          setDragging(false);
        }}
      >
        {tiles.map((tile, i) => (
          <figure
            key={`${tile.label}-${i}`}
            className={`relative w-[220px] shrink-0 overflow-hidden sm:w-[280px] ${
              tile.tall ? "h-[360px] sm:h-[440px]" : "mt-10 h-[300px] sm:h-[360px]"
            }`}
            style={{ background: tile.gradient }}
          >
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 78% 18%, rgba(255,254,226,0.5) 0%, transparent 40%), linear-gradient(0deg, rgba(22,22,21,0.5), transparent 55%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
              <span style={{ fontFamily: DISPLAY }} className="text-[28px] font-bold uppercase leading-none">
                {tile.label}
              </span>
              <span className="text-[11px] font-bold tabular-nums text-[#FFFEE2]/80">
                {String(i + 1).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
        <div className="flex w-[220px] shrink-0 flex-col justify-between bg-[#F96D3D] p-5 text-[#161615] sm:w-[280px]">
          <p style={{ fontFamily: DISPLAY }} className="text-[40px] font-bold uppercase leading-[0.9]">
            Next fixture: yours
          </p>
          <a
            href="#"
            className="mt-10 inline-flex w-fit rounded-full border-2 border-[#161615] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:bg-[#161615] hover:text-[#FFFEE2]"
          >
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
}
