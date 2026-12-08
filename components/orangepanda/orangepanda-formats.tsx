import { useState } from "react";
import { Store } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Formats                                             */
/* Rebuild bersih dari orangepanda.nl (tanpa gambar counter asli).     */
/* Section gelap: heading + intro, pemilih 5 format bernomor,         */
/* dan area visual "shop counter" berupa tile placeholder yang        */
/* berganti label sesuai format aktif. Deskripsi tiap format adalah   */
/* placeholder satu baris — teks asli tidak ada di HTML situs.        */
/* ------------------------------------------------------------------ */

export type OrangePandaFormat = {
  /** Nama format. */
  name: string;
  /** Deskripsi placeholder satu baris (bukan teks asli situs). */
  description: string;
};

export type OrangePandaFormatsProps = {
  /** Judul section. */
  heading?: string;
  /** Paragraf intro di bawah judul. */
  intro?: string;
  /** Daftar 5 format beserta deskripsi placeholder. */
  formats?: OrangePandaFormat[];
  /** Indeks format aktif awal. */
  defaultFormat?: number;
};

const DEFAULT_FORMATS: OrangePandaFormat[] = [
  {
    name: "Museum Classics",
    description:
      "Placeholder — timeless masterpieces and museum icons, made to take home.",
  },
  {
    name: "City Collections",
    description:
      "Placeholder — the icons and stories of a city, in one lenticular collection.",
  },
  {
    name: "Contemporary",
    description:
      "Placeholder — bold, current art and design for modern museum shops.",
  },
  {
    name: "Themed Collections",
    description:
      "Placeholder — seasonal and themed sets built around one single idea.",
  },
  {
    name: "Custom Designs",
    description:
      "Placeholder — a collection designed from scratch for your store.",
  },
];

export default function OrangePandaFormats({
  heading = "Find the Right Collection for Your Store",
  intro = "From museum classics to custom designs, discover lenticular collections made for your shop, your stories and your audience.",
  formats = DEFAULT_FORMATS,
  defaultFormat = 0,
}: OrangePandaFormatsProps) {
  const [activeFormat, setActiveFormat] = useState(defaultFormat);
  const active = formats[activeFormat] ?? formats[0];

  return (
    <section
      id="formats"
      className="font-orangepanda min-h-[100svh] w-full overflow-hidden bg-[#080808] px-4 pt-[clamp(3rem,9vh,6.875rem)] pb-4 text-[#FFFFFF]"
    >
      <div className="flex flex-col gap-10">
        <h2 className="max-w-[650px] text-[30px] leading-[1.1] font-bold tracking-[-0.02em] md:text-[48px] md:tracking-[-0.04em]">
          {heading}
        </h2>

        <p className="max-w-[560px] text-[12px] leading-[1.4] font-medium tracking-[-0.01em] text-[#D0CEC4] md:text-[14px]">
          {intro}
        </p>

        <div
          className="flex flex-wrap gap-x-8 gap-y-3"
          role="tablist"
          aria-label="Collection formats"
        >
          {formats.map((format, index) => {
            const isActive = index === activeFormat;
            return (
              <button
                key={format.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFormat(index)}
                className={`flex items-baseline gap-2 py-2 text-left text-[14px] leading-[1.4] font-medium tracking-[-0.01em] transition-colors ${
                  isActive
                    ? "text-[#FFFFFF]"
                    : "text-[#D0CEC4] hover:text-[#FFFFFF]"
                }`}
              >
                <span className="text-[12px] font-semibold tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{format.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-4 rounded-[0.3125rem] bg-white/10">
          <Store
            className="h-12 w-12 text-[#D0CEC4]"
            aria-hidden="true"
          />
          <p className="px-6 text-center text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-[32px]">
            {active.name}
          </p>
          <p className="px-6 text-center text-[12px] leading-[1.4] font-medium tracking-[0.08em] text-[#D0CEC4] uppercase">
            Shop counter — placeholder
          </p>
        </div>

        <p className="text-[12px] leading-[1.4] font-medium tracking-[-0.01em] text-[#D0CEC4] md:text-[14px]">
          {active.description}
        </p>
      </div>
    </section>
  );
}
