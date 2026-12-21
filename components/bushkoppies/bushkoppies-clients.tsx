// Clients — rebuild bersih (clean room) dari section (05) Bushkoppies; nama placeholder, tanpa aset asli.
// Mirip aslinya: grid nama brand condensed uppercase besar 2024—now, hover berubah flare.

import { ArrowUpRight } from "lucide-react";

export type BushkoppiesClientsProps = {
  index?: string;
  sectionLabel?: string;
  period?: string;
  clients?: string[];
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

export default function BushkoppiesClients({
  index = "05",
  sectionLabel = "Played with",
  period = "2024 — now",
  clients = [
    "Club North",
    "United City",
    "Home Ground",
    "Final Whistle",
    "Derby Day",
    "Away End",
    "Springbok Radio",
    "Kit Room",
    "Terrace Talk",
  ],
}: BushkoppiesClientsProps) {
  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#E9E8CF] px-[clamp(16px,2.4vw,40px)] py-16 text-[#161615] sm:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-[#161615] pt-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
          ({index}) <span className="ml-2 text-[#F96D3D]">{sectionLabel}</span>
        </p>
        <p
          style={{ fontFamily: DISPLAY }}
          className="text-[28px] font-bold uppercase leading-none text-[#8A8A7E] sm:text-[36px]"
        >
          {period}
        </p>
      </div>

      <div className="mt-10 grid border-l border-t border-[#161615]/25 sm:grid-cols-2 lg:grid-cols-3">
        {clients.map((client, i) => (
          <a
            key={client}
            href="#"
            className="group relative flex min-h-[120px] flex-col justify-between border-b border-r border-[#161615]/25 p-5 transition hover:bg-[#161615] sm:min-h-[150px]"
          >
            <span className="flex items-start justify-between">
              <span className="text-[11px] font-bold tabular-nums text-[#8A8A7E]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#F96D3D] opacity-0 transition group-hover:opacity-100" />
            </span>
            <span
              style={{ fontFamily: DISPLAY }}
              className="mt-6 text-[clamp(34px,4.5vw,54px)] font-bold uppercase leading-[0.9] transition group-hover:text-[#F96D3D]"
            >
              {client}
            </span>
          </a>
        ))}
      </div>

      <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-[#8A8A7E]">
        Your badge here next season
        <span className="ml-2 text-[#F96D3D]">— join the squad</span>
      </p>
    </section>
  );
}
