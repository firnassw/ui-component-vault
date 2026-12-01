import { useState } from "react";
import { Asterisk, ChevronDown } from "lucide-react";

/** Mark spiral kecil — digambar sendiri sebagai path SVG. */
function SpiralMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 16 a1.5 1.5 0 0 1 3 0 a3 3 0 0 1 -6 0 a4.5 4.5 0 0 1 9 0 a6 6 0 0 1 -12 0 a7.5 7.5 0 0 1 15 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type AgatsClient = {
  name: string;
  tag: string;
  description: string;
};

/** Data default memakai nama klien placeholder — ganti dengan klien asli. */
const DEFAULT_CLIENTS: AgatsClient[] = [
  {
    name: "Client One",
    tag: "Brand Identity",
    description:
      "Contoh deskripsi proyek — ganti dengan cerita singkat tentang klien, tantangan, dan hasil kerjanya.",
  },
  {
    name: "Client Two",
    tag: "Motion Campaign",
    description:
      "Contoh deskripsi proyek — ganti dengan cerita singkat tentang klien, tantangan, dan hasil kerjanya.",
  },
  {
    name: "Client Three",
    tag: "Digital Experience",
    description:
      "Contoh deskripsi proyek — ganti dengan cerita singkat tentang klien, tantangan, dan hasil kerjanya.",
  },
];

type AgatsFeaturedWorkProps = {
  /** Daftar klien; default memakai data placeholder di atas. */
  clients?: AgatsClient[];
  /** Index baris yang terbuka saat pertama render. */
  defaultExpandedIndex?: number;
};

export default function AgatsFeaturedWork({
  clients = DEFAULT_CLIENTS,
  defaultExpandedIndex = 0,
}: AgatsFeaturedWorkProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(
    defaultExpandedIndex,
  );

  return (
    <section className="bg-[#F3F0EA] px-5 py-16 text-[#1D2B25] sm:px-8 sm:py-24 lg:px-12">
      <p className="text-[11px] font-semibold tracking-[0.25em] text-[#1D2B25]/60 uppercase">
        Featured Work
      </p>

      <div className="mt-10">
        {clients.map((client, i) => {
          const open = expandedIndex === i;
          return (
            <div
              key={client.name}
              className="border-t border-[#1D2B25]/15 last:border-b"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setExpandedIndex(open ? null : i)}
                className={`flex w-full items-center justify-between gap-4 py-6 text-left transition-colors sm:py-8 ${
                  open
                    ? "text-[#1D2B25]"
                    : "text-[#9AA59F] hover:text-[#1D2B25]"
                }`}
              >
                <span className="font-agats-display text-[clamp(2rem,6vw,4.5rem)] leading-none tracking-wide uppercase">
                  {client.name}
                </span>
                <ChevronDown
                  className={`h-8 w-8 shrink-0 transition-transform duration-300 sm:h-10 sm:w-10 ${
                    open ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {open && (
                <div className="grid gap-6 pb-8 sm:pb-10 md:grid-cols-5">
                  {/* Blok visual placeholder */}
                  <div className="relative aspect-video overflow-hidden bg-[#0F7A55] md:col-span-3">
                    <SpiralMark className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 text-[#F3F0EA]/25" />
                    <Asterisk
                      className="absolute -top-4 -right-4 h-28 w-28 text-[#FF9EC4]"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-3 left-3 text-[11px] font-semibold tracking-[0.18em] text-[#F3F0EA]/80 uppercase">
                      Project visual — ganti dengan gambar proyek
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-[11px] font-semibold tracking-[0.25em] text-[#0F7A55] uppercase">
                      {client.tag}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#1D2B25]/75">
                      {client.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pernyataan penutup — huruf O pada CONNECTION diganti spiral.
          aria-label menjaga kalimat tetap benar bagi pembaca layar dan
          salin-tempel (tanpa itu terbaca "CNNECTION"). */}
      <p
        aria-label="When the connection is real, it shows"
        className="font-agats-display mt-16 text-[clamp(1.75rem,5vw,3.75rem)] leading-[1.05] tracking-wide uppercase sm:mt-24"
      >
        When the c
        <SpiralMark className="inline-block h-[0.82em] w-[0.82em] align-[-0.08em] text-[#0F7A55]" />
        nnection is real, it shows
      </p>
    </section>
  );
}
