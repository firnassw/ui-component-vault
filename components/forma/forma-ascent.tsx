import { useState } from "react";

export default function FormaAscent() {
  const [km, setKm] = useState(7.5);
  const heights = [
    620, 730, 715, 883, 998, 940, 1180, 1360, 1510, 1405, 1690, 1840, 1730,
    1990, 2100, 2320, 2190, 1920, 1880, 1610, 1520, 1230, 1290, 988, 860,
  ];
  const i = Math.min(23, Math.floor(km * 2));
  const h = heights[i] + (km * 2 - i) * (heights[i + 1] - heights[i]);
  const y = (v: number) => 310 - v / 8;
  const line = heights.map((v, j) => j * 30 + "," + y(v)).join(" ");
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">04</b>Forma
        </span>
        <span>Field notes</span>
      </header>
      <div className="my-5 flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-[Georgia] text-4xl italic">Bukit Aruna</h2>
        <output className="font-mono">
          {km.toFixed(1)} km{" "}
          <b className="ml-3 text-[#bd381d]">{Math.round(h)} mdpl</b>
        </output>
      </div>
      <svg viewBox="0 0 720 310" className="w-full">
        <circle cx="190" cy="105" r="62" fill="#e75834" />
        <path
          fill="#c8c4ad"
          d="M0 172L46 137 89 153 150 114 205 152 246 127 309 142 423 75 480 113 552 59 619 122 678 94 720 116V310H0Z"
        />
        <polygon points={line + " 720,310 0,310"} fill="#293c33" />
        {heights.map((v, j) => (
          <path
            key={j}
            stroke="#ffffff"
            opacity=".28"
            d={"M" + j * 30 + " " + y(v) + "V310"}
          />
        ))}
        <path stroke="#bd381d" strokeWidth="2" d={"M" + km * 60 + " 0V310"} />
        <circle
          cx={km * 60}
          cy={y(h)}
          r="8"
          fill="#bd381d"
          stroke="white"
          strokeWidth="3"
        />
      </svg>
      <input
        aria-label="Jarak dalam kilometer"
        className="mt-4 w-full"
        type="range"
        min="0"
        max="12"
        step=".1"
        value={km}
        onChange={(e) => setKm(+e.target.value)}
      />
      <div className="flex justify-between font-mono text-xs">
        <span>0 km</span>
        <span>6 km</span>
        <span>12 km</span>
      </div>
    </section>
  );
}
