import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Portfolio — Selected Work list (dark)                               */
/* Rebuild bersih dari inacionakiti.com (tanpa aset/klien asli).        */
/* Judul baris abu-abu saat idle, memutih saat hover, plus pratinjau   */
/* mengambang yang mengikuti kursor (hanya pointer: fine).             */
/* ------------------------------------------------------------------ */

export type SelectedWorkProject = {
  id: string;
  /** Nomor baris dua digit, mis. "01". */
  number: string;
  /** Nama proyek/klien. */
  title: string;
  /** Satu kalimat deskripsi pekerjaan. */
  description: string;
  /** Kategori, mis. "Coffee & subscriptions". */
  category: string;
  /** Platform, mis. "Shopify Plus". */
  platform: string;
  /** Konteks pembangunan, mis. "Built at Northwind Studio". */
  builtAt: string;
  /** Domain untuk pil pratinjau, mis. "atlascoffee.co". */
  domain: string;
  href: string;
  /** Warna awal gradien blok pratinjau. */
  previewFrom: string;
  /** Warna akhir gradien blok pratinjau. */
  previewTo: string;
};

export type PortfolioSelectedWorkProps = {
  /** Label kecil di atas judul. */
  label?: string;
  /** Judul besar section. */
  heading?: string;
  /** Daftar proyek (default 4 proyek placeholder). */
  projects?: SelectedWorkProject[];
  /** Warna aksen tombol pratinjau. */
  accent?: string;
};

const DEFAULT_PROJECTS: SelectedWorkProject[] = [
  {
    id: "atlas-coffee",
    number: "01",
    title: "Atlas Coffee Co.",
    description: "Specialty coffee, brewed for the web.",
    category: "Coffee & subscriptions",
    platform: "Shopify Plus",
    builtAt: "Built at Northwind Studio",
    domain: "atlascoffee.co",
    href: "#",
    previewFrom: "#5B5FE0",
    previewTo: "#A0A1E3",
  },
  {
    id: "nordwind-atelier",
    number: "02",
    title: "Nordwind Atelier",
    description: "A tailored storefront for a Copenhagen fashion house.",
    category: "Fashion & apparel",
    platform: "Shopify Plus",
    builtAt: "Built at Northwind Studio",
    domain: "nordwindatelier.com",
    href: "#",
    previewFrom: "#0E7C6B",
    previewTo: "#7FD1C0",
  },
  {
    id: "lumen-skincare",
    number: "03",
    title: "Lumen Skincare",
    description: "Clean skincare with a checkout that converts.",
    category: "Beauty & skincare",
    platform: "Shopify",
    builtAt: "Built at Fieldwork",
    domain: "lumenskincare.com",
    href: "#",
    previewFrom: "#C77E2B",
    previewTo: "#F2C879",
  },
  {
    id: "fieldnotes-studio",
    number: "04",
    title: "Fieldnotes Studio",
    description: "Editorial goods for people who still write things down.",
    category: "Stationery & goods",
    platform: "Shopify Plus",
    builtAt: "Built at Fieldwork",
    domain: "fieldnotesstudio.com",
    href: "#",
    previewFrom: "#C24B6B",
    previewTo: "#F2A0B5",
  },
];

const PREVIEW_WIDTH = 345;
const PREVIEW_HEIGHT = 266;

export default function PortfolioSelectedWork({
  label = "(03) Selected Work",
  heading = "Selected work.",
  projects = DEFAULT_PROJECTS,
  accent = "#5B5FE0",
}: PortfolioSelectedWorkProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const previewProject =
    finePointer && hoveredIndex !== null && cursor !== null
      ? projects[hoveredIndex]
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

  return (
    <section className="w-full bg-[#0E0E0E] text-[#ECEAE7]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Header */}
        <p className="text-xs font-medium tracking-[0.2em] text-[#A0A1E3] uppercase">
          {label}
        </p>
        <h2 className="mt-4 text-[clamp(36px,3.3vw,48px)] leading-none font-medium tracking-[-0.02em]">
          {heading}
        </h2>

        {/* Rows */}
        <ul
          className="mt-12 border-t border-[#2A2A2A]"
          onMouseMove={(event) =>
            setCursor({ x: event.clientX, y: event.clientY })
          }
          onMouseLeave={() => {
            setHoveredIndex(null);
            setCursor(null);
          }}
        >
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;
            return (
            <li key={project.id}>
              <a
                href={project.href}
                className="flex items-center gap-4 border-b border-[#2A2A2A] py-6 sm:gap-6 lg:py-8"
                onMouseEnter={() => setHoveredIndex(index)}
                aria-label={`${project.title} — ${project.category}, ${project.platform}`}
              >
                {/* Number */}
                <span
                  className="w-8 shrink-0 text-sm font-medium text-[#6E6E6E] tabular-nums"
                  aria-hidden="true"
                >
                  {project.number}
                </span>

                {/* Title + description */}
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[clamp(28px,3.3vw,48px)] leading-[1.05] font-medium tracking-[-0.02em] transition-colors duration-200 ${
                      isHovered ? "text-[#ECEAE7]" : "text-[#6E6E6E]"
                    }`}
                  >
                    {project.title}
                  </span>
                  <span className="mt-2 block truncate text-base leading-relaxed text-[#6E6E6E]">
                    {project.description}
                  </span>
                </span>

                {/* Meta kanan */}
                <span className="hidden shrink-0 text-right sm:block">
                  <span className="block text-sm font-medium text-[#ECEAE7]/90">
                    {project.category} · {project.platform}
                  </span>
                  <span className="mt-1 block text-sm text-[#6E6E6E]">
                    {project.builtAt}
                  </span>
                </span>

                {/* Arrow */}
                <span className="ml-4 shrink-0 sm:ml-6" aria-hidden="true">
                  {isHovered ? (
                    <ArrowUpRight className="h-6 w-6 text-[#ECEAE7]" />
                  ) : (
                    <ArrowRight className="h-6 w-6 text-[#6E6E6E]" />
                  )}
                </span>
              </a>
            </li>
            );
          })}
        </ul>
      </div>

      {/* Floating preview — hanya pointer: fine, mengikuti kursor */}
      {previewProject && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 h-[266px] w-[345px] rotate-[-7deg] overflow-hidden rounded-2xl shadow-2xl"
          style={{
            left: previewLeft,
            top: previewTop,
            backgroundImage: `linear-gradient(135deg, ${previewProject.previewFrom}, ${previewProject.previewTo})`,
          }}
        >
          <span className="absolute inset-0 flex items-center justify-center text-[140px] leading-none font-bold text-white/20 select-none">
            {previewProject.title.charAt(0)}
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            {previewProject.domain}
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <span
              className="flex h-[75px] w-[75px] flex-col items-center justify-center gap-0.5 rounded-full text-white"
              style={{ backgroundColor: accent }}
            >
              <span className="text-[11px] leading-none font-semibold">
                Visit site
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </div>
      )}
    </section>
  );
}
