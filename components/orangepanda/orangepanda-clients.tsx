import { useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Clients                                              */
/* Rebuild bersih dari orangepanda.nl (tanpa aset / peta asli).        */
/* Section hitam: heading + petunjuk di atas, panel peta placeholder   */
/* di bawah dengan 15 marker kota; klik marker menampilkan label kota  */
/* + kartu preview di dalam panel, di atas overlay hitam 50%. Posisi  */
/* marker ilustratif (persen dari panel peta), bukan koordinat         */
/* terukur dari peta asli.                                             */
/* ------------------------------------------------------------------ */

export type OrangePandaCity = {
  /** Id kota, huruf kecil sesuai daftar asli (mis. "barcelona"). */
  id: string;
  /** Nama kota yang ditampilkan. */
  label: string;
  /** Posisi ilustratif dalam persen dari panel peta. */
  x: number;
  /** Posisi ilustratif dalam persen dari panel peta. */
  y: number;
};

export type OrangePandaClientsProps = {
  /** Heading tengah section. */
  heading?: string;
  /** Daftar 15 kota Eropa dengan posisi ilustratif. */
  cities?: OrangePandaCity[];
  /** Petunjuk kecil di bawah heading. */
  hint?: string;
};

const DEFAULT_CITIES: OrangePandaCity[] = [
  { id: "barcelona", label: "Barcelona", x: 26, y: 72 },
  { id: "berlin", label: "Berlin", x: 50, y: 38 },
  { id: "brussels", label: "Brussels", x: 33, y: 42 },
  { id: "copenhagen", label: "Copenhagen", x: 50, y: 20 },
  { id: "gothenburg", label: "Gothenburg", x: 48, y: 13 },
  { id: "hamburg", label: "Hamburg", x: 48, y: 30 },
  { id: "helsinki", label: "Helsinki", x: 64, y: 8 },
  { id: "liege", label: "Liege", x: 36, y: 45 },
  { id: "lisbon", label: "Lisbon", x: 8, y: 78 },
  { id: "london", label: "London", x: 22, y: 38 },
  { id: "milan", label: "Milan", x: 44, y: 62 },
  { id: "oslo", label: "Oslo", x: 43, y: 7 },
  { id: "paris", label: "Paris", x: 30, y: 52 },
  { id: "stockholm", label: "Stockholm", x: 56, y: 10 },
  { id: "vienna", label: "Vienna", x: 58, y: 58 },
];

export default function OrangePandaClients({
  heading = "Found across Europe's most memorable destinations",
  cities = DEFAULT_CITIES,
  hint = "Tap a marker to preview the destination",
}: OrangePandaClientsProps) {
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const active = cities.find((city) => city.id === activeCity) ?? null;

  return (
    <section className="font-orangepanda bg-[#000000] px-6 py-20 text-center text-[#FFFFFF] lg:py-[8.75rem]">
      <h2 className="mx-auto max-w-[835px] text-[30px] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[48px] sm:tracking-[-0.04em]">
        {heading}
      </h2>
      <p className="mt-6 text-sm font-medium text-[#D0CEC4]">{hint}</p>

      {/* Panel peta placeholder: marker hanya di dalam panel, tidak menabrak heading */}
      <div className="relative mx-auto mt-16 aspect-[4/3] w-full max-w-[1200px] overflow-hidden rounded-[5px] bg-[#080808] sm:aspect-[16/9]">
        {cities.map((city) => {
          const isActive = city.id === activeCity;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => setActiveCity(isActive ? null : city.id)}
              aria-label={city.label}
              aria-pressed={isActive}
              style={{ left: `${city.x}%`, top: `${city.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2 outline-none"
            >
              <span
                className={`block h-3 w-3 rounded-full border-2 border-[#000000] bg-[#FFFFFF] transition-transform ${
                  isActive ? "scale-125" : "group-hover:scale-125"
                }`}
              />
              <span
                className={`absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-[2px] bg-[#FFFFFF] px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-[#000000] transition-opacity ${
                  isActive
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {city.label}
              </span>
            </button>
          );
        })}

        {/* Overlay hitam 50% saat ada kota aktif */}
        {active && (
          <button
            type="button"
            aria-label="Close destination preview"
            onClick={() => setActiveCity(null)}
            className="absolute inset-0 z-10 cursor-pointer bg-[#00000080]"
          />
        )}

        {/* Kartu detail kota aktif */}
        {active && (
          <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-6">
            <div className="w-full max-w-[400px] rounded-[5px] bg-[#FFFFFF] p-4 text-left text-[#000000]">
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-[5px] bg-[#F5F5F5]">
                <ImageIcon className="h-8 w-8" aria-hidden="true" />
                <p className="text-[10px] leading-none tracking-[0.2em] uppercase opacity-60">
                  Preview placeholder
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-[24px] leading-[1.2] font-semibold tracking-[-0.025em]">
                  {active.label}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCity(null)}
                  aria-label="Close"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] bg-[#000000] text-[#FFFFFF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
