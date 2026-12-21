// Fixtures — rebuild bersih (clean room) dari section (02) Bushkoppies; data placeholder, tanpa aset asli.
// Mirip aslinya: daftar proyek ala jadwal pertandingan, baris aktif mengubah panel preview, counter 01/05.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type BushkoppiesFixture = {
  client: string;
  project: string;
  discipline: string;
  gradient: string;
};

export type BushkoppiesFixturesProps = {
  index?: string;
  sectionLabel?: string;
  title?: string;
  fixtures?: BushkoppiesFixture[];
  archiveLabel?: string;
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

const DEFAULT_FIXTURES: BushkoppiesFixture[] = [
  { client: "Club North", project: "Season launch film", discipline: "Film", gradient: "linear-gradient(150deg,#2E64F8,#161615)" },
  { client: "United City", project: "Derby week identity", discipline: "Design", gradient: "linear-gradient(150deg,#F96D3D,#E4B21F)" },
  { client: "Home Ground", project: "Match-day broadcast pack", discipline: "Live", gradient: "linear-gradient(150deg,#161615,#2E64F8)" },
  { client: "Final Whistle", project: "Champions campaign", discipline: "Campaign", gradient: "linear-gradient(150deg,#E4B21F,#F96D3D)" },
  { client: "Springbok Radio", project: "Fan anthem series", discipline: "Social", gradient: "linear-gradient(150deg,#8A8A7E,#161615)" },
];

export default function BushkoppiesFixtures({
  index = "02",
  sectionLabel = "Highlights",
  title = "The fixtures",
  fixtures = DEFAULT_FIXTURES,
  archiveLabel = "Full archive",
}: BushkoppiesFixturesProps) {
  const [active, setActive] = useState(0);
  const current = fixtures[active] ?? fixtures[0];

  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#E9E8CF] px-[clamp(16px,2.4vw,40px)] py-16 text-[#161615] sm:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-[#161615] pt-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
          ({index}) <span className="ml-2 text-[#F96D3D]">{sectionLabel}</span>
        </p>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] tabular-nums text-[#8A8A7E]">
          {String(active + 1).padStart(2, "0")} / {String(fixtures.length).padStart(2, "0")}
        </p>
      </div>
      <h2
        style={{ fontFamily: DISPLAY }}
        className="mt-6 text-[clamp(56px,10vw,140px)] font-bold uppercase leading-[0.85] tracking-tight"
      >
        {title}
      </h2>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="hidden grid-cols-12 gap-3 border-b border-[#161615]/25 pb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A8A7E] sm:grid">
            <span className="col-span-1">No.</span>
            <span className="col-span-4">Client</span>
            <span className="col-span-4">Project</span>
            <span className="col-span-3 text-right">Discipline</span>
          </div>
          {fixtures.map((f, i) => (
            <button
              key={`${f.client}-${f.project}`}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`grid w-full grid-cols-12 items-baseline gap-3 border-b border-[#161615]/25 py-4 text-left transition sm:py-5 ${
                active === i ? "bg-[#FFFEE2] px-3 sm:-mx-3" : "px-0"
              }`}
            >
              <span className={`col-span-2 text-[12px] font-bold tabular-nums sm:col-span-1 ${active === i ? "text-[#F96D3D]" : "text-[#8A8A7E]"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                style={{ fontFamily: DISPLAY }}
                className="col-span-10 text-[30px] font-bold uppercase leading-none sm:col-span-4 sm:text-[40px]"
              >
                {f.client}
              </span>
              <span className="col-span-7 pl-[16.6%] text-[14px] text-[#161615]/70 sm:col-span-4 sm:pl-0 sm:text-[15px]">
                {f.project}
              </span>
              <span className="col-span-3 text-right text-[11px] font-bold uppercase tracking-[0.16em] text-[#2E64F8]">
                {f.discipline}
              </span>
            </button>
          ))}
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] underline decoration-[#F96D3D] decoration-2 underline-offset-4 transition hover:text-[#F96D3D]"
          >
            {archiveLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="lg:col-span-4">
          <div
            className="relative flex min-h-[280px] flex-col justify-between overflow-hidden p-5 text-[#FFFEE2] transition-all duration-500 lg:sticky lg:top-6 lg:min-h-[420px]"
            style={{ background: current?.gradient }}
          >
            <span className="inline-flex w-fit items-center gap-2 bg-[#161615] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F96D3D]" />
              {current?.discipline}
            </span>
            <div>
              <p style={{ fontFamily: DISPLAY }} className="text-[44px] font-bold uppercase leading-[0.9]">
                {current?.client}
              </p>
              <p className="mt-1 text-[14px] text-[#FFFEE2]/85">{current?.project}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
