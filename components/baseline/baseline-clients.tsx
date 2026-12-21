// Clients — rebuild bersih (clean room) dari section klien Baseline Studio; nama brand placeholder.
// Judul + grid nama hairline, statistik serif besar 1M+ / $100M+ di sel bawah.

export type BaselineClientsProps = {
  label?: string;
  heading?: string;
  brands?: string[];
  stats?: { value: string; label: string }[];
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineClients({
  label = "(Clients)",
  heading = "Brands we've worked with",
  brands = [
    "Northwind", "Atlas Legal", "Fjord", "Helios Health",
    "Kite & Co", "Meridian", "Oslo Bank", "Vertex Labs",
    "Lumen AI", "Harbor Hotels", "Pioneer EV", "Studio Nord",
  ],
  stats = [
    { value: "1M+", label: "People reached by launches we designed" },
    { value: "$100M+", label: "Client revenue influenced by new brands" },
  ],
}: BaselineClientsProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F6F6F6] text-[#040404]">
      <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D9]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-8 pt-14 md:px-8 md:pt-20">
          <div>
            <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">{label}</p>
            <h2 className="mt-3 max-w-[640px] text-[36px] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[52px]">
              {heading}
            </h2>
          </div>
          <span style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            04 / Clients
          </span>
        </div>

        {/* grid nama brand, sel hairline */}
        <div className="grid grid-cols-2 border-t border-[#D9D9D9] sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <div
              key={brand}
              className={`group flex h-[104px] items-center justify-between px-5 transition-colors hover:bg-[#040404] md:h-[124px] md:px-6 ${
                i % 2 === 1 ? "border-l border-[#D9D9D9]" : ""
              } sm:[&:nth-child(3n+2)]:border-l sm:[&:nth-child(3n+3)]:border-l lg:[&:nth-child(4n+2)]:border-l lg:[&:nth-child(4n+3)]:border-l lg:[&:nth-child(4n+4)]:border-l ${
                i >= 2 ? "border-t border-[#D9D9D9]" : ""
              } sm:[&:nth-child(-n+3)]:border-t-0 lg:[&:nth-child(-n+4)]:border-t-0`}
            >
              <span className="text-[18px] font-medium tracking-tight transition-colors group-hover:text-white md:text-[21px]">
                {brand}
              </span>
              <span aria-hidden className="h-[10px] w-[20px] shrink-0 bg-[#040404] transition-colors group-hover:bg-white" />
            </div>
          ))}
        </div>

        {/* statistik serif besar */}
        <div className="grid border-t border-[#D9D9D9] sm:grid-cols-2">
          {stats.map((stat, i) => (
            <div key={stat.value} className={`px-5 py-8 md:px-8 md:py-10 ${i > 0 ? "border-t border-[#D9D9D9] sm:border-l sm:border-t-0" : ""}`}>
              <p style={{ fontFamily: SERIF }} className="text-[56px] leading-none tracking-tight md:text-[80px]">
                {stat.value}
              </p>
              <p className="mt-3 max-w-[320px] text-[13px] leading-relaxed text-[#6B6B6B]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
