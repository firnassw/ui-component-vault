import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Store,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Venues                                              */
/* Rebuild bersih dari orangepanda.nl (tanpa data venue asli penuh).   */
/* Section abu-abu: judul + counter digit-roll, filter tipe & negara, */
/* grid kartu venue, dan pagination. 3 venue memakai nama + alamat    */
/* asli situs; 6 sisanya placeholder generik. Counter menampilkan     */
/* total 75 saat tidak ada filter, dan jumlah hasil saat filter aktif  */
/* (digit bergulir vertikal setiap kali angka berubah).               */
/* ------------------------------------------------------------------ */

export type OrangePandaVenueType = "Museums" | "Stores";

export type OrangePandaVenue = {
  /** Nama venue. */
  name: string;
  /** Alamat venue. */
  address: string;
  /** Tipe venue. */
  type: OrangePandaVenueType;
  /** Negara venue. */
  country: string;
};

export type OrangePandaVenuesProps = {
  /** Judul section. */
  heading?: string;
  /** Jumlah total venue situs (ditampilkan saat tidak ada filter). */
  totalCount?: number;
  /** Daftar venue placeholder. */
  venues?: OrangePandaVenue[];
  /** Jumlah kartu per halaman. */
  pageSize?: number;
  /** Daftar negara di dropdown (termasuk "All countries"). */
  countries?: string[];
};

const DEFAULT_VENUES: OrangePandaVenue[] = [
  {
    name: "'t Paleisje",
    address: "Paleisstraat 5, 1012 RB Amsterdam",
    type: "Stores",
    country: "Netherlands",
  },
  {
    name: "A'DAM Lookout",
    address: "Overhoeksplein 5, 1031 KS Amsterdam",
    type: "Museums",
    country: "Netherlands",
  },
  {
    name: "Catacombes de Paris",
    address: "1 Avenue du Colonel Henri Rol-Tanguy, 75014 Paris",
    type: "Museums",
    country: "France",
  },
  {
    name: "Museum Shop Berlin",
    address: "Berlin, Germany",
    type: "Stores",
    country: "Germany",
  },
  {
    name: "Museum Shop London",
    address: "London, United Kingdom",
    type: "Stores",
    country: "United Kingdom",
  },
  {
    name: "Museum Shop Stockholm",
    address: "Stockholm, Sweden",
    type: "Museums",
    country: "Sweden",
  },
  {
    name: "Museum Shop Copenhagen",
    address: "Copenhagen, Denmark",
    type: "Museums",
    country: "Denmark",
  },
  {
    name: "Gift Shop Vienna",
    address: "Vienna, Austria",
    type: "Stores",
    country: "Austria",
  },
  {
    name: "Museum Shop Madrid",
    address: "Madrid, Spain",
    type: "Museums",
    country: "Spain",
  },
];

const DEFAULT_COUNTRIES: string[] = [
  "All countries",
  "Austria",
  "Belgium",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Italy",
  "Netherlands",
  "Norway",
  "Portugal",
  "Spain",
  "Sweden",
  "United Kingdom",
];

const TYPE_FILTERS: ("All" | OrangePandaVenueType)[] = [
  "All",
  "Museums",
  "Stores",
];

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Satu digit yang bergulir vertikal saat nilainya berubah. */
function DigitRoll({ value }: { value: number }) {
  const digits = String(value).split("");
  return (
    <span className="inline-flex" aria-label={String(value)}>
      {digits.map((digit, index) => (
        <span
          key={index}
          className="inline-block h-[1em] overflow-hidden leading-[1]"
          aria-hidden="true"
        >
          <span
            className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{ transform: `translateY(calc(-${digit} * 1em))` }}
          >
            {DIGITS.map((n) => (
              <span
                key={n}
                className="flex h-[1em] items-center justify-center leading-[1]"
              >
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function OrangePandaVenues({
  heading = "Where to Get Yours",
  totalCount = 75,
  venues = DEFAULT_VENUES,
  pageSize = 3,
  countries = DEFAULT_COUNTRIES,
}: OrangePandaVenuesProps) {
  const [activeType, setActiveType] = useState<"All" | OrangePandaVenueType>(
    "All",
  );
  const [activeCountry, setActiveCountry] = useState("All countries");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredVenue, setHoveredVenue] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      venues.filter(
        (venue) =>
          (activeType === "All" || venue.type === activeType) &&
          (activeCountry === "All countries" ||
            venue.country === activeCountry),
      ),
    [venues, activeType, activeCountry],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageVenues = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const noFilter = activeType === "All" && activeCountry === "All countries";
  const displayedCount = noFilter ? totalCount : filtered.length;

  function chooseType(type: "All" | OrangePandaVenueType) {
    setActiveType(type);
    setPage(1);
  }

  function chooseCountry(country: string) {
    setActiveCountry(country);
    setDropdownOpen(false);
    setPage(1);
  }

  return (
    <section
      id="where-to-buy"
      className="font-orangepanda w-full bg-[#F5F5F5] px-4 py-20 text-[#000000] md:px-5 md:py-[8.75rem]"
    >
      <div className="flex flex-col gap-10 md:gap-20">
        <h2 className="text-[30px] leading-[1.1] font-bold tracking-[-0.02em] md:text-[48px] md:tracking-[-0.04em]">
          {heading}
          <span className="ml-[0.4375rem] inline-block text-[24px] leading-[1.1] font-semibold tracking-[-0.025em] whitespace-nowrap">
            ( <DigitRoll value={displayedCount} /> )
          </span>
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div
            className="flex flex-wrap gap-x-6"
            role="group"
            aria-label="Filter by type"
          >
            {TYPE_FILTERS.map((type) => {
              const isActive = type === activeType;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => chooseType(type)}
                  className="relative py-[0.625rem] text-[14px] leading-[1.4] font-medium tracking-[-0.01em]"
                >
                  {type}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[0.08em] bg-[#000000] transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              onClick={() => setDropdownOpen((open) => !open)}
              className="flex items-center gap-[0.625rem] py-[0.625rem] text-[14px] leading-[1.4] font-medium tracking-[-0.01em]"
            >
              {activeCountry}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close country menu"
                  tabIndex={-1}
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setDropdownOpen(false)}
                />
                <ul
                  role="listbox"
                  aria-label="Filter by country"
                  className="absolute right-0 z-20 mt-2 w-[220px] rounded-[0.3125rem] bg-[#FFFFFF] p-1 shadow-lg"
                >
                  {countries.map((country) => {
                    const isSelected = country === activeCountry;
                    return (
                      <li key={country} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => chooseCountry(country)}
                          className={`w-full rounded-[0.125rem] px-[0.9375rem] py-[0.625rem] text-left text-[14px] leading-[1.4] font-medium tracking-[-0.01em] ${
                            isSelected ? "bg-[#F5F5F5]" : ""
                          }`}
                        >
                          {country}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        </div>

        {pageVenues.length === 0 ? (
          <p className="text-[12px] leading-[1.4] font-medium tracking-[-0.01em] md:text-[14px]">
            No venues match the selected filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-[0.3125rem] md:grid-cols-3">
            {pageVenues.map((venue) => {
              const isDimmed =
                hoveredVenue !== null && hoveredVenue !== venue.name;
              return (
                <article
                  key={venue.name}
                  onMouseEnter={() => setHoveredVenue(venue.name)}
                  onMouseLeave={() => setHoveredVenue(null)}
                  className={`relative flex flex-col gap-3 rounded-[0.3125rem] bg-[#FFFFFF] p-5 transition-opacity duration-300 ${
                    isDimmed ? "opacity-50" : "opacity-100"
                  }`}
                >
                  {venue.type === "Museums" ? (
                    <Landmark
                      className="absolute top-5 right-5 h-5 w-5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Store
                      className="absolute top-5 right-5 h-5 w-5"
                      aria-hidden="true"
                    />
                  )}
                  <h3 className="pr-10 text-[20px] leading-[1.2] font-semibold tracking-[-0.025em] md:text-[24px]">
                    {venue.name}
                  </h3>
                  <p className="text-[12px] leading-[1.4] font-medium tracking-[-0.01em] md:text-[14px]">
                    {venue.address}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            className="flex items-center gap-2 rounded-[0.125rem] bg-[#FFFFFF] px-4 py-2 text-[14px] leading-[1.4] font-medium tracking-[-0.01em] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </button>
          <span className="min-w-[3rem] text-center text-[14px] leading-[1.4] font-medium tracking-[-0.01em] tabular-nums">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-2 rounded-[0.125rem] bg-[#FFFFFF] px-4 py-2 text-[14px] leading-[1.4] font-medium tracking-[-0.01em] disabled:opacity-30"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
