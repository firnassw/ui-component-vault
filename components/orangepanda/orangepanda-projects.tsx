import { forwardRef, useRef, useState } from "react";
import type { RefObject } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Projects                                             */
/* Rebuild bersih dari orangepanda.nl (tanpa foto proyek asli).        */
/* Section putih: heading + intro, lalu dua baris marquee horizontal   */
/* yang bisa di-drag (pointer events); tiap baris berisi 7 tile        */
/* placeholder unik yang diulang 2x. Lebar kartu tidak terukur di      */
/* sumber — dipakai rasio 3/2 dari tinggi kartu (142px mobile /        */
/* 284px desktop) sebagai pendekatan.                                  */
/* ------------------------------------------------------------------ */

export type OrangePandaProjectsProps = {
  /** Heading section. */
  heading?: string;
  /** Paragraf pengantar di bawah heading. */
  intro?: string;
  /** Caption 7 tile proyek unik per baris. */
  captions?: string[];
  /** Tampilkan tombol prev/next. */
  showControls?: boolean;
};

const DEFAULT_CAPTIONS: string[] = [
  "Lenticular Orange Panda bookmarks",
  "Shopper reaching for a 3D postcard",
  "Van Gogh and Munch inspired 3D bookmarks",
  "Orange Panda bookmarks and Amsterdam souvenirs",
  "Retro synthwave 3D artwork",
  "Orange Panda 3D Art neon sign",
  "Acrylic stand of Van Gogh themed lenticular art",
];

/** Satu baris marquee horizontal yang bisa di-drag. */
const DragRow = forwardRef<
  HTMLDivElement,
  { captions: string[]; label: string }
>(function DragRow({ captions, label }, ref) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const tiles = [...captions, ...captions];

  return (
    <div
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      role="region"
      aria-label={label}
      onPointerDown={(event) => {
        setIsDragging(true);
        dragStart.current = {
          x: event.clientX,
          scrollLeft: innerRef.current?.scrollLeft ?? 0,
        };
        innerRef.current?.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!isDragging || !innerRef.current) return;
        innerRef.current.scrollLeft =
          dragStart.current.scrollLeft - (event.clientX - dragStart.current.x);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      className={`overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      } select-none`}
    >
      <div className="flex w-max gap-[10px] pr-[10px]">
        {tiles.map((caption, index) => (
          <figure
            key={`${caption}-${index}`}
            className={`relative aspect-[3/2] h-[142px] shrink-0 overflow-hidden rounded-[5px] sm:h-[284px] ${
              index % 2 === 0
                ? "bg-[#F5F5F5] text-[#000000]"
                : "bg-[#080808] text-[#FFFFFF]"
            }`}
          >
            <span className="flex h-full w-full items-center justify-center">
              <ImageIcon className="h-8 w-8" aria-hidden="true" />
            </span>
            <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] rounded-[2px] bg-[#FFFFFF] px-2 py-1 text-left text-[11px] leading-snug font-medium text-[#000000]">
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
});

export default function OrangePandaProjects({
  heading = "Projects in the Wild",
  intro = "See how Orange Panda products live beyond the studio — in museums, attractions, destination brands and retail spaces across Europe.",
  captions = DEFAULT_CAPTIONS,
  showControls = true,
}: OrangePandaProjectsProps) {
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  const scrollRow = (
    ref: RefObject<HTMLDivElement | null>,
    direction: 1 | -1,
  ) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  // Baris kedua memakai urutan caption yang digeser agar tidak identik.
  const rowTwoCaptions = [...captions.slice(3), ...captions.slice(0, 3)];

  return (
    <section
      id="projects"
      className="font-orangepanda bg-[#FFFFFF] px-6 py-20 text-[#000000] lg:py-[8.75rem]"
    >
      <h2 className="mx-auto max-w-4xl text-center text-[30px] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[48px] sm:tracking-[-0.04em]">
        {heading}
      </h2>
      <p className="mx-auto mt-6 max-w-[35rem] text-center text-[14px] leading-[1.4] font-medium">
        {intro}
      </p>

      {showControls && (
        <div className="mx-auto mt-10 flex max-w-6xl justify-end gap-2">
          <button
            type="button"
            aria-label="Scroll projects back"
            onClick={() => {
              scrollRow(rowOneRef, -1);
              scrollRow(rowTwoRef, -1);
            }}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[5px] bg-[#000000] text-[#FFFFFF]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll projects forward"
            onClick={() => {
              scrollRow(rowOneRef, 1);
              scrollRow(rowTwoRef, 1);
            }}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[5px] bg-[#000000] text-[#FFFFFF]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="mt-12">
        <DragRow ref={rowOneRef} captions={captions} label="Projects row one" />
      </div>
      <div className="mt-[10px]">
        <DragRow
          ref={rowTwoRef}
          captions={rowTwoCaptions}
          label="Projects row two"
        />
      </div>
    </section>
  );
}
