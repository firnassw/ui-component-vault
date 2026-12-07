import { useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* 6G Studio — Project Lightbox                                       */
/* Rebuild bersih dari 6g-studio.com (tanpa gambar asli). Modal        */
/* detail proyek: permukaan putih rounded 14px, grid kolom media       */
/* 662px + kolom sisi, judul Eurostile clamp 22–40px, meta dt/dd      */
/* (label 8px abu-abu, nilai 10px), deskripsi, tombol kaca             */
/* (glass) tutup dan panah prev/next.                                 */
/* ------------------------------------------------------------------ */

export type SixGLightboxProject = {
  id: string;
  /** Judul proyek, huruf kapital. */
  title: string;
  /** Nama klien. */
  client: string;
  /** Kategori proyek. */
  category: string;
  /** Tahun proyek. */
  year: string;
  /** Deskripsi satu paragraf. */
  description: string;
  /** Warna dasar blok media (tint proyek). */
  tint: string;
};

export type SixGStudioLightboxProps = {
  /** Daftar proyek di dalam lightbox (default 3 proyek). */
  projects?: SixGLightboxProject[];
  /** Indeks awal. */
  initialIndex?: number;
};

const DEFAULT_PROJECTS: SixGLightboxProject[] = [
  {
    id: "24h-ile-maurice",
    title: "24H À L'Île Maurice",
    client: "Zack Nani",
    category: "Social Media",
    year: "2026",
    description:
      "YouTube video assets for content creator Zack Nani’s 24-hour trip to Mauritius, designed to capture the island’s vibrant atmosphere and tropical feel.",
    tint: "#151F1B",
  },
  {
    id: "adidas-versus",
    title: "Adidas Versus",
    client: "Zack Nani",
    category: "Social Media",
    year: "2023",
    description:
      "Art direction for Versus by Zack Nani, a studio show produced to promote the brand Adidas Rugby.",
    tint: "#3F9EEA",
  },
  {
    id: "en-terrasse",
    title: "En Terrasse",
    client: "Yass Encore",
    category: "Social Media",
    year: "2025",
    description:
      "Art direction for En Terrasse, a show on Twitch hosted by streamer Yass Encore.",
    tint: "#5DAF84",
  },
];

export default function SixGStudioLightbox({
  projects = DEFAULT_PROJECTS,
  initialIndex = 0,
}: SixGStudioLightboxProps) {
  const [index, setIndex] = useState(
    Math.min(Math.max(initialIndex, 0), projects.length - 1),
  );
  const project = projects[index] ?? DEFAULT_PROJECTS[0];

  const step = (delta: number) =>
    setIndex(
      (value) => (value + delta + projects.length) % projects.length,
    );

  return (
    <div className="flex w-full justify-center bg-[#111111] p-6 sm:p-10">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative grid w-full max-w-[1100px] overflow-hidden rounded-[14px] bg-[#FFFFFF] text-[#000000] lg:grid-cols-[662px_minmax(0,1fr)]"
      >
        {/* Kolom media */}
        <div
          className="relative flex aspect-[16/10] items-center justify-center lg:aspect-auto lg:min-h-[420px]"
          style={{ backgroundColor: project.tint }}
        >
          <div className="flex flex-col items-center gap-3">
            <ImageIcon
              className="h-10 w-10 text-white/40"
              aria-hidden="true"
            />
            <p className="text-[10px] leading-none tracking-[0.2em] text-white/60 uppercase">
              Cover — placeholder
            </p>
          </div>
          <span className="font-6g-display absolute bottom-4 left-4 text-xs font-bold tracking-[0.08em] text-white/70 uppercase">
            6G Studio
          </span>
        </div>

        {/* Kolom sisi */}
        <div className="relative min-w-0 p-6 pt-16 sm:p-10 sm:pt-20">
          <button
            type="button"
            aria-label="Tutup"
            className="absolute top-4 left-6 grid h-10 w-10 place-items-center rounded-[12px] bg-[#E2E2E29E] backdrop-blur-md transition-colors hover:bg-[#D2D2D29E] sm:left-10"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <h3 className="font-6g-display max-w-[8em] text-[clamp(22px,2.93vw,40px)] leading-[0.94] font-bold tracking-tight text-balance uppercase">
            {project.title}
          </h3>

          <dl className="mt-6">
            {[
              ["Client", project.client],
              ["Category", project.category],
              ["Year", project.year],
            ].map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[120px_minmax(0,1fr)] items-baseline border-b border-[#EEEEEE] py-2"
              >
                <dt className="text-[8px] leading-none tracking-[0.2em] text-[#7F7F7F] uppercase">
                  {term}
                </dt>
                <dd className="text-[10px] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 max-w-[388px] text-[10px] leading-[1.45] tracking-[0.34px] text-[#7F7F7F]">
            {project.description}
          </p>

          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase tabular-nums">
              {index + 1} / {projects.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Proyek sebelumnya"
                onClick={() => step(-1)}
                className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#E2E2E29E] backdrop-blur-md transition-colors hover:bg-[#D2D2D29E]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Proyek berikutnya"
                onClick={() => step(1)}
                className="grid h-10 w-10 place-items-center rounded-[12px] bg-[#E2E2E29E] backdrop-blur-md transition-colors hover:bg-[#D2D2D29E]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
