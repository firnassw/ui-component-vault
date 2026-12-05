import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* SJS — Prime Cuts work table (filterable, dim-not-hide)              */
/* Rebuild bersih dari sweetjusticesound.com/collabs (tanpa aset /     */
/* klien asli). Filter tipe meredupkan baris yang tak cocok; hover     */
/* (pointer: fine) mewarnai baris merah dan memunculkan pratinjau      */
/* poster mengambang mengikuti kursor.                                 */
/* ------------------------------------------------------------------ */

export type CutType = "Interactive" | "Linear" | "Technology" | "SweejTech";

export type PrimeCut = {
  id: string;
  /** Judul proyek/kolaborasi fiktif. */
  title: string;
  /** Tahun rilis, atau "TBC". */
  year: string;
  /** Satu baris lingkup pekerjaan audio. */
  info: string;
  /** 1–2 tipe pekerjaan. */
  types: CutType[];
  /** Warna awal gradien blok pratinjau. */
  previewFrom: string;
  /** Warna akhir gradien blok pratinjau. */
  previewTo: string;
};

export type SjsPrimeCutsProps = {
  /** Label kecil di atas judul. */
  label?: string;
  /** Judul besar section. */
  heading?: string;
  /** Daftar baris (default 10 baris placeholder). */
  rows?: PrimeCut[];
};

const TYPE_DOT: Record<CutType, string> = {
  Interactive: "#00DB0F",
  Linear: "#EA04FF",
  Technology: "#FF4400",
  SweejTech: "#006FFF",
};

const FILTERS: CutType[] = ["Interactive", "Linear", "Technology", "SweejTech"];

const DEFAULT_ROWS: PrimeCut[] = [
  {
    id: "emberfall",
    title: "Emberfall",
    year: "2026",
    info: "Full game audio, adaptive music and creature vocals",
    types: ["Interactive"],
    previewFrom: "#D00934",
    previewTo: "#FF4400",
  },
  {
    id: "neon-harbor",
    title: "Neon Harbor",
    year: "2025",
    info: "Cinematic score, UI sounds and rain ambience",
    types: ["Interactive", "Technology"],
    previewFrom: "#006FFF",
    previewTo: "#00DB0F",
  },
  {
    id: "salt-road",
    title: "The Salt Road",
    year: "2025",
    info: "Linear mix, dialogue mastering and foley",
    types: ["Linear"],
    previewFrom: "#EA04FF",
    previewTo: "#D00934",
  },
  {
    id: "starlight-drift",
    title: "Starlight Drift",
    year: "TBC",
    info: "Procedural audio engine and dynamic soundtrack",
    types: ["Technology", "Interactive"],
    previewFrom: "#1A1A1A",
    previewTo: "#006FFF",
  },
  {
    id: "ironwood-tales",
    title: "Ironwood Tales",
    year: "2024",
    info: "Voice direction, sound design and music",
    types: ["Linear", "Interactive"],
    previewFrom: "#7A1E14",
    previewTo: "#D00934",
  },
  {
    id: "voidrunner",
    title: "Voidrunner",
    year: "2026",
    info: "Spatial audio, weapon layers and engine hums",
    types: ["Technology", "SweejTech"],
    previewFrom: "#006FFF",
    previewTo: "#EA04FF",
  },
  {
    id: "paper-lanterns",
    title: "Paper Lanterns",
    year: "2024",
    info: "Ambient score, festival crowds and paper foley",
    types: ["Linear"],
    previewFrom: "#FF4400",
    previewTo: "#F2C879",
  },
  {
    id: "deep-current",
    title: "Deep Current",
    year: "2025",
    info: "Underwater ambience, sonar pings and score",
    types: ["Interactive", "Linear"],
    previewFrom: "#006FFF",
    previewTo: "#00DB0F",
  },
  {
    id: "ashen-crown",
    title: "Ashen Crown",
    year: "TBC",
    info: "Battle audio, choir recording and mix",
    types: ["Linear", "Technology"],
    previewFrom: "#1A1A1A",
    previewTo: "#D00934",
  },
  {
    id: "little-orbit",
    title: "Little Orbit",
    year: "2026",
    info: "Cozy puzzle audio, chimes and UI feedback",
    types: ["Interactive", "SweejTech"],
    previewFrom: "#00DB0F",
    previewTo: "#006FFF",
  },
];

const PREVIEW_WIDTH = 120;
const PREVIEW_HEIGHT = 184;

export default function SjsPrimeCuts({
  label = "Prime Cuts",
  heading = "Prime cuts.",
  rows = DEFAULT_ROWS,
}: SjsPrimeCutsProps) {
  const [activeFilter, setActiveFilter] = useState<CutType | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const previewRow =
    finePointer && hoveredIndex !== null && cursor !== null
      ? rows[hoveredIndex]
      : null;

  // Pratinjau menempel di kanan kursor; pindah ke kiri bila mepet tepi kanan.
  const flip =
    cursor !== null && cursor.x > window.innerWidth - (PREVIEW_WIDTH + 75);
  const previewLeft = cursor
    ? flip
      ? cursor.x - PREVIEW_WIDTH - 24
      : cursor.x + 24
    : 0;
  const previewTop = cursor
    ? Math.max(8, cursor.y - PREVIEW_HEIGHT / 2)
    : 0;

  const isDimmed = (row: PrimeCut) =>
    activeFilter !== null && !row.types.includes(activeFilter);

  const [firstWord, ...restWords] = heading.split(" ");

  return (
    <section className="w-full bg-[#FFFFFF] text-[#0D0809]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Label + heading */}
        <p>
          <span className="inline-block bg-[#FAD9DA] px-2 py-1 text-xs font-bold tracking-[0.18em] text-[#D00934] uppercase">
            {label}
          </span>
        </p>
        <h2 className="mt-5 text-[clamp(40px,6vw,72px)] leading-[0.95] font-extrabold tracking-tight">
          <span className="text-[#D00934]">{firstWord}</span>{" "}
          {restWords.join(" ")}
        </h2>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {FILTERS.map((type) => {
            const active = activeFilter === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(active ? null : type)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "border-transparent bg-[#0D0809] text-white"
                    : "border-[#D9D9D9] bg-white text-[#0D0809] hover:border-[#0D0809]"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: TYPE_DOT[type] }}
                  aria-hidden="true"
                />
                {type}
              </button>
            );
          })}
          <span className="ml-auto text-sm font-medium text-[#999999] tabular-nums">
            {rows.length} cuts
          </span>
        </div>

        {/* Header row */}
        <div className="mt-8 hidden grid-cols-[minmax(0,1.2fr)_4rem_minmax(0,2.4fr)_5.5rem] items-center gap-x-4 border-b border-[#E5E5E5] pb-2 sm:grid">
          <span className="text-[13px] font-bold tracking-[0.14em] text-[#999999] uppercase">
            Title
          </span>
          <span className="text-[13px] font-bold tracking-[0.14em] text-[#999999] uppercase">
            Year
          </span>
          <span className="text-[13px] font-bold tracking-[0.14em] text-[#999999] uppercase">
            Info
          </span>
          <span className="text-right text-[13px] font-bold tracking-[0.14em] text-[#999999] uppercase">
            Types
          </span>
        </div>

        {/* Rows */}
        <ul
          onMouseMove={(event) =>
            setCursor({ x: event.clientX, y: event.clientY })
          }
          onMouseLeave={() => {
            setHoveredIndex(null);
            setCursor(null);
          }}
        >
          {rows.map((row, index) => {
            const isHovered = hoveredIndex === index;
            const dimmed = isDimmed(row);
            const titleColor = isHovered
              ? "text-white"
              : dimmed
                ? "text-[#C9C9C9]"
                : "text-[#0D0809]";
            const metaColor = isHovered
              ? "text-white/85"
              : dimmed
                ? "text-[#C9C9C9]"
                : "text-[#6B6B66]";
            return (
              <li key={row.id}>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  onMouseEnter={() => setHoveredIndex(index)}
                  aria-label={`${row.title}, ${row.year} — ${row.info}`}
                  className={`block border-b border-[#E5E5E5] transition-colors duration-200 ${
                    isHovered ? "bg-[#D00934]" : ""
                  }`}
                >
                  {/* Desktop: satu baris grid */}
                  <span className="hidden grid-cols-[minmax(0,1.2fr)_4rem_minmax(0,2.4fr)_5.5rem] items-center gap-x-4 py-2 sm:grid">
                    <span
                      className={`truncate text-xl leading-tight font-bold ${titleColor}`}
                    >
                      {row.title}
                    </span>
                    <span className={`text-base font-medium ${metaColor}`}>
                      {row.year}
                    </span>
                    <span className={`truncate text-base ${metaColor}`}>
                      {row.info}
                    </span>
                    <span className="flex items-center justify-end gap-1.5">
                      {row.types.map((type) => (
                        <span
                          key={type}
                          title={type}
                          className="h-3.5 w-3.5 shrink-0 rounded-full"
                          style={{ backgroundColor: TYPE_DOT[type] }}
                          aria-label={type}
                        />
                      ))}
                    </span>
                  </span>

                  {/* Mobile: judul + dot, lalu tahun dan info */}
                  <span className="block py-2.5 sm:hidden">
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className={`min-w-0 truncate text-lg leading-tight font-bold ${titleColor}`}
                      >
                        {row.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {row.types.map((type) => (
                          <span
                            key={type}
                            title={type}
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{ backgroundColor: TYPE_DOT[type] }}
                            aria-label={type}
                          />
                        ))}
                      </span>
                    </span>
                    <span
                      className={`mt-1 block truncate text-sm ${metaColor}`}
                    >
                      {row.year} · {row.info}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Floating poster preview — hanya pointer: fine, mengikuti kursor */}
      {previewRow && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 h-[184px] w-[120px] rotate-[-4deg] overflow-hidden shadow-2xl"
          style={{
            left: previewLeft,
            top: previewTop,
            backgroundImage: `linear-gradient(135deg, ${previewRow.previewFrom}, ${previewRow.previewTo})`,
          }}
        >
          <span className="absolute inset-0 flex items-center justify-center text-6xl leading-none font-extrabold text-white/25 select-none">
            {previewRow.title.charAt(0)}
          </span>
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-black/55 px-2.5 py-2 text-[11px] leading-none font-bold text-white">
            <span className="min-w-0 truncate">{previewRow.title}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </span>
        </div>
      )}
    </section>
  );
}
