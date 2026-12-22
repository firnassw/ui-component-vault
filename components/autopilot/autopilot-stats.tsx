// Stats — clean-room rebuild of the Autopilot headline numbers section; placeholder figures.
export interface AutopilotStat {
  label: string;
  value: string;
  asOf: string;
}

export interface AutopilotStatsProps {
  stats?: AutopilotStat[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotStats({
  stats = [
    { label: "Total assets connected", value: "$12.4B", asOf: "As of Dec 2026" },
    { label: "Total payouts to Pilots", value: "$8.9M", asOf: "As of Dec 2026" },
    { label: "Amount invested", value: "$2B", asOf: "As of Dec 2026" },
  ],
}: AutopilotStatsProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-24">
      <div className="grid border-y border-[#222222] md:grid-cols-3">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`py-10 md:py-14 ${i > 0 ? "border-t border-[#222222] md:border-l md:border-t-0 md:pl-10" : ""} ${i < stats.length - 1 ? "md:pr-10" : ""}`}
          >
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#DCDDE0]">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#3CBE69]" />
              {stat.label}
            </p>
            <p className="mt-4 text-[56px] font-medium leading-[0.9] tracking-tight tabular-nums md:text-[76px]">{stat.value}</p>
            <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-[#DCDDE0]">{stat.asOf}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
