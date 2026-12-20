// Trusted — rebuild bersih (clean room) dari strip logo Slate; teks placeholder, tanpa aset asli.
// Judul singkat di atas grid nama brand teks dengan garis hairline pemisah.

export type SlateTrustedProps = {
  title?: string;
  brands?: string[];
};

const FONT = "'Outfit', system-ui, sans-serif";

export default function SlateTrusted({
  title = "Trusted by marketing teams at 400+ brands",
  brands = [
    "Northwind",
    "Arena FC",
    "Streamly",
    "KICKOFF",
    "Daily Roast",
    "Pulse FM",
    "Orbit Air",
    "Maison",
    "Trailhead",
    "Velocity",
    "Campus TV",
    "Harbor Co",
  ],
}: SlateTrustedProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-20">
        <p className="text-center text-[15px] font-semibold uppercase tracking-[0.18em] text-[#0D2E30]/60">
          {title}
        </p>
        <ul className="mt-10 grid grid-cols-2 border-l border-t border-[#0D2E30]/10 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand, i) => (
            <li
              key={brand}
              className="flex h-24 items-center justify-center border-b border-r border-[#0D2E30]/10 px-4 text-center transition hover:bg-white"
            >
              <span
                className={
                  i % 3 === 0
                    ? "text-[19px] font-extrabold tracking-tight"
                    : i % 3 === 1
                      ? "text-[17px] font-bold uppercase tracking-[0.22em]"
                      : "text-[19px] font-semibold italic"
                }
              >
                {brand}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
