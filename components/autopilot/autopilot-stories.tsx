// Pilot Stories — clean-room rebuild of the Autopilot stories carousel; placeholder pilots, CSS avatars.
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface AutopilotPilot {
  name: string;
  handle: string;
  bio: string;
  aum: string;
  subscribers: string;
  since: string;
}

export interface AutopilotStoriesProps {
  eyebrow?: string;
  headline?: string;
  pilots?: AutopilotPilot[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotStories({
  eyebrow = "Pilot Stories",
  headline = "The next Warren Buffett will be found on Autopilot.",
  pilots = [
    { name: "Maya Chen", handle: "@maya-compounds", bio: "Former engineer who runs a concentrated quality-growth fund and writes a weekly thesis note.", aum: "$4.2M", subscribers: "12,480", since: "2025" },
    { name: "Jordan Ellis", handle: "@jordan-value", bio: "Deep-value investor hunting overlooked small caps with strong free cash flow.", aum: "$2.8M", subscribers: "8,930", since: "2025" },
    { name: "Priya Nair", handle: "@priya-dividends", bio: "Dividend grower focused on durable moats and steady income for long horizons.", aum: "$6.1M", subscribers: "19,205", since: "2024" },
    { name: "Sam Okafor", handle: "@sam-momentum", bio: "Momentum trader rotating into market leaders with disciplined risk rules.", aum: "$1.9M", subscribers: "6,412", since: "2026" },
  ],
}: AutopilotStoriesProps) {
  const [index, setIndex] = useState(0);
  const pilot = pilots[index];
  const go = (dir: number) => setIndex((i) => (i + dir + pilots.length) % pilots.length);
  const initials = pilot.name.split(" ").map((p) => p[0]).join("");

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-28">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#3CBE69]">{eyebrow}</p>
      <h2 className="mt-4 max-w-[820px] text-[40px] font-medium leading-[1.0] tracking-tight md:text-[64px]">{headline}</h2>

      <div className="mt-12 grid gap-6 rounded-[28px] border border-[#222222] bg-[#141414] p-6 md:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#222222] text-[20px] font-medium" style={{ background: "radial-gradient(circle at 32% 28%, #333333 0%, #151515 72%)" }}>
              {initials}
            </span>
            <div>
              <p className="text-[26px] font-medium leading-tight tracking-tight">{pilot.name}</p>
              <p className="text-[13px] text-[#DCDDE0]">{pilot.handle}</p>
            </div>
          </div>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-[#DCDDE0]">{pilot.bio}</p>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous pilot" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#222222] bg-[#151515] transition hover:border-[#F1F2F3]">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next pilot" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#222222] bg-[#151515] transition hover:border-[#F1F2F3]">
              <ArrowRight className="h-5 w-5" />
            </button>
            <div className="ml-2 flex gap-2">
              {pilots.map((p, i) => (
                <button key={p.handle} type="button" onClick={() => setIndex(i)} aria-label={`Show ${p.name}`} className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-[#3CBE69]" : "w-2 bg-[#222222]"}`} />
              ))}
            </div>
          </div>
        </div>

        <dl className="grid content-start gap-px overflow-hidden rounded-[20px] border border-[#222222] bg-[#222222]">
          {[
            ["Assets under management", pilot.aum],
            ["Subscribers", pilot.subscribers],
            ["Piloting since", pilot.since],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between bg-[#151515] px-5 py-4">
              <dt className="text-[11px] uppercase tracking-[0.16em] text-[#DCDDE0]">{label}</dt>
              <dd className="text-[22px] font-medium tracking-tight tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
