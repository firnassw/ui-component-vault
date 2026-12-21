// Ticker — rebuild bersih (clean room) dari bar bawah siaran Bushkoppies; nama placeholder, tanpa aset asli.
// Mirip aslinya: blok LIVE flare kiri, marquee nama uppercase dipisah segitiga gold, jam SAST kanan.

import { useEffect, useState } from "react";

export type BushkoppiesTickerProps = {
  liveLabel?: string;
  names?: string[];
  timezoneLabel?: string;
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

function useSastClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Africa/Johannesburg",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function BushkoppiesTicker({
  liveLabel = "Live",
  names = ["Club North", "United City", "Springbok Radio", "Derby Day", "Home Ground", "Final Whistle"],
  timezoneLabel = "SAST",
}: BushkoppiesTickerProps) {
  const time = useSastClock();
  const loop = [...names, ...names];

  return (
    <div
      style={{ fontFamily: FONT }}
      className="flex items-stretch overflow-hidden bg-[#161615] text-[#FFFEE2]"
    >
      <style>{`@keyframes bk-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <span
        style={{ fontFamily: DISPLAY }}
        className="z-10 flex shrink-0 items-center gap-2 bg-[#F96D3D] px-4 py-3 text-[20px] font-bold uppercase leading-none tracking-[0.04em] text-[#161615] sm:px-6 sm:text-[24px]"
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#161615]" />
        {liveLabel}
      </span>

      <div className="relative flex-1 overflow-hidden" aria-hidden>
        <div
          className="flex w-max items-center gap-8 whitespace-nowrap px-8 py-3"
          style={{ animation: "bk-ticker 28s linear infinite" }}
        >
          {loop.map((name, i) => (
            <span key={`${name}-${i}`} className="flex items-center gap-8">
              <span
                style={{ fontFamily: DISPLAY }}
                className="text-[20px] font-bold uppercase leading-none tracking-[0.04em] sm:text-[24px]"
              >
                {name}
              </span>
              <span
                aria-hidden
                className="inline-block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-[#E4B21F]"
              />
            </span>
          ))}
        </div>
      </div>

      <span className="z-10 flex shrink-0 items-center gap-2 border-l border-[#FFFEE2]/15 px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] tabular-nums sm:px-6">
        <span className="hidden text-[#8A8A7E] sm:inline">{timezoneLabel}</span>
        {time}
      </span>
    </div>
  );
}
