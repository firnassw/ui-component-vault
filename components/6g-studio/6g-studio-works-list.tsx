import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* 6G Studio — Works List                                             */
/* Rebuild bersih dari 6g-studio.com (tanpa aset / gambar asli).       */
/* Daftar karya raksasa Eurostile uppercase (clamp 22–40px): baris      */
/* abu-abu #7F7F7F yang menghitam saat hover, panah pink saat hover,   */
/* filter vertikal di kanan dengan penanda panah. Klik sebuah baris     */
/* membuka "on-pink state": latar section jadi pink #FF295E seperti    */
/* di situs aslinya; klik lagi untuk kembali.                          */
/* ------------------------------------------------------------------ */

export type SixGWork = {
  id: string;
  /** Judul proyek, huruf kapital. */
  title: string;
  /** Nama klien. */
  client: string;
  /** Kategori: Social Media / Thumbnails / Music / Logos / Corporate. */
  category: string;
  /** Tahun proyek. */
  year: string;
};

export type SixGStudioWorksListProps = {
  /** Label kecil di atas daftar. */
  label?: string;
  /** Daftar karya (default 12 proyek). */
  projects?: SixGWork[];
};

const FILTERS = [
  "All",
  "Social Media",
  "Thumbnails",
  "Music",
  "Logos",
  "Corporate",
];

const DEFAULT_PROJECTS: SixGWork[] = [
  { id: "adidas-versus", title: "Adidas Versus", client: "Zack Nani", category: "Social Media", year: "2023" },
  { id: "en-terrasse", title: "En Terrasse", client: "Yass Encore", category: "Social Media", year: "2025" },
  { id: "french-battle", title: "French Battle", client: "Webedia", category: "Social Media", year: "2023" },
  { id: "hustle-games-offline", title: "Hustle Games Offline", client: "3DMax", category: "Social Media", year: "2025" },
  { id: "zevent-2025", title: "Zevent 2025", client: "Zack Nani", category: "Social Media", year: "2025" },
  { id: "raid-clairefontaine", title: "Raid to Clairefontaine", client: "Zack Nani", category: "Social Media", year: "2023" },
  { id: "24h-ile-maurice", title: "24H À L'Île Maurice", client: "Zack Nani", category: "Social Media", year: "2026" },
  { id: "comment-percer", title: "Comment Percer en 6 Mois", client: "WRLD Mag", category: "Thumbnails", year: "2022" },
  { id: "karmine-life-seoul", title: "Karmine Life Seoul", client: "Karmine Corp", category: "Thumbnails", year: "2025" },
  { id: "logo-82", title: "Logo", client: "+82", category: "Logos", year: "2026" },
  { id: "vlog-athenes", title: "Vlog À Athènes", client: "Zack Nani", category: "Thumbnails", year: "2026" },
  { id: "la-fusee", title: "La Fusée", client: "La F", category: "Music", year: "2023" },
];

export default function SixGStudioWorksList({
  label = "Works",
  projects = DEFAULT_PROJECTS,
}: SixGStudioWorksListProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);
  const onPink = selectedId !== null;

  const filterButton = (filter: string, vertical: boolean) => {
    const active = activeFilter === filter;
    if (vertical) {
      return (
        <button
          key={filter}
          type="button"
          aria-pressed={active}
          onClick={() => {
            setActiveFilter(filter);
            setSelectedId(null);
          }}
          className={`flex items-center gap-2 py-1 text-left text-[10px] leading-none tracking-[0.14em] uppercase transition-colors ${
            active
              ? onPink
                ? "font-bold text-[#FFFFFF]"
                : "font-bold text-[#000000]"
              : onPink
                ? "text-black/60 hover:text-[#000000]"
                : "text-[#7F7F7F] hover:text-[#000000]"
          }`}
        >
          {active && (
            <ChevronRight
              className={`h-3.5 w-3.5 shrink-0 ${
                onPink ? "text-[#FFFFFF]" : "text-[#FF295E]"
              }`}
              aria-hidden="true"
            />
          )}
          {filter}
        </button>
      );
    }
    return (
      <button
        key={filter}
        type="button"
        aria-pressed={active}
        onClick={() => {
          setActiveFilter(filter);
          setSelectedId(null);
        }}
        className={`rounded-full border px-3 py-2 text-[10px] leading-none tracking-[0.14em] uppercase transition-colors ${
          active
            ? onPink
              ? "border-white/60 bg-white/10 font-bold text-[#FFFFFF]"
              : "border-[#000000] bg-[#000000] font-bold text-white"
            : onPink
              ? "border-black/30 text-black/70 hover:text-[#000000]"
              : "border-[#E5E5E5] text-[#7F7F7F] hover:text-[#000000]"
        }`}
      >
        {filter}
      </button>
    );
  };

  return (
    <section
      className={`w-full transition-colors duration-300 ${
        onPink ? "bg-[#FF295E] text-[#000000]" : "bg-[#FFFFFF] text-[#000000]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:py-20 lg:px-12">
        {/* Header */}
        <div className="flex items-baseline justify-between gap-4">
          <p
            className={`text-[8px] leading-none font-medium tracking-[0.2em] uppercase ${
              onPink ? "text-black/70" : "text-[#7F7F7F]"
            }`}
          >
            {label}
          </p>
          <p
            className={`text-[10px] leading-none tabular-nums ${
              onPink ? "text-black/70" : "text-[#7F7F7F]"
            }`}
          >
            {visible.length} projects
          </p>
        </div>

        {/* Filter mobile: chips horizontal */}
        <div className="mt-8 flex flex-wrap gap-2 lg:hidden">
          {FILTERS.map((filter) => filterButton(filter, false))}
        </div>

        <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_180px] lg:gap-12">
          {/* Daftar karya */}
          <ul>
            {visible.map((project) => {
              const hovered = hoveredId === project.id;
              const selected = selectedId === project.id;
              return (
                <li key={project.id} className="border-t border-black/10 last:border-b">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() =>
                      setSelectedId(selected ? null : project.id)
                    }
                    aria-pressed={selected}
                    className="flex w-full items-baseline justify-between gap-4 py-3 text-left"
                  >
                    <span
                      className={`font-6g-display min-w-0 truncate text-[clamp(22px,2.93vw,40px)] leading-[1.075] font-bold tracking-tight uppercase transition-colors ${
                        selected
                          ? onPink
                            ? "text-[#FFFFFF]"
                            : "text-[#FF295E]"
                          : hovered
                            ? "text-[#000000]"
                            : onPink
                              ? "text-black/60"
                              : "text-[#7F7F7F]"
                      }`}
                    >
                      {project.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span
                        className={`hidden text-[10px] leading-none tracking-[0.14em] uppercase sm:block ${
                          onPink ? "text-black/70" : "text-[#7F7F7F]"
                        }`}
                      >
                        {project.client} · {project.year}
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-opacity ${
                          hovered || selected
                            ? "text-[#FF295E] opacity-100"
                            : "opacity-0"
                        } ${onPink && (hovered || selected) ? "text-[#FFFFFF]" : ""}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="border-t border-black/10 py-8 text-sm text-[#7F7F7F]">
                No projects in this category yet.
              </li>
            )}
          </ul>

          {/* Filter desktop: daftar vertikal */}
          <aside className="hidden lg:block" aria-label="Filter karya">
            <div className="flex flex-col items-start gap-2">
              {FILTERS.map((filter) => filterButton(filter, true))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
