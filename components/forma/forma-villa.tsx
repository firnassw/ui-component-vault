import { useState } from "react";

export default function FormaVilla() {
  const [split, setSplit] = useState(43);
  const house = (ink: boolean) => (
    <svg
      viewBox="0 0 720 360"
      className="block w-full"
      stroke="#191a17"
      fill={ink ? "#f6f2e9" : "#eadfc9"}
      strokeWidth="1.2"
    >
      <rect width="720" height="360" stroke="none" />
      <circle cx="495" cy="113" r="83" fill={ink ? "none" : "#e95130"} />
      <path d="M0 305H720M0 314H720M0 336H720" />
      {[78, 111, 601, 634, 669].map((x, i) => (
        <ellipse
          key={x}
          cx={x}
          cy={209 + (i % 2) * 22}
          rx="19"
          ry={96 - (i % 2) * 22}
          fill={ink ? "#f6f2e9" : "#343f32"}
        />
      ))}
      <path d="M158 305V126L297 71 564 115V305Z" />
      <path d="M297 71V305H158V126Z" fill={ink ? "none" : "#b9a685"} />
      <path
        d="M130 143L297 86 589 131V215L297 195 130 240Z"
        fill={ink ? "#f6f2e9" : "#fffaf0"}
      />
      <path d="M130 143L297 86V195L130 240Z" fill={ink ? "none" : "#cfbaa0"} />
      <path
        d="M319 116L563 151V193L319 171ZM298 195L564 213V305H298ZM158 233L268 203V305H158Z"
        fill={ink ? "none" : "#252b28"}
      />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={
            "M" +
            (323 + i * 24) +
            " " +
            (117 + i * 3.4) +
            "v" +
            (54 - i * 1.4) +
            " M" +
            (302 + i * 28) +
            " " +
            (196 + i * 1.87) +
            "v" +
            (109 - i * 1.87)
          }
          stroke={ink ? "#191a17" : "#cfbaa0"}
        />
      ))}
      <path d="M348 305V296H489V305H502V314H334V305ZM348 305H489" />
    </svg>
  );
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">02</b>Forma
        </span>
        <span>Architecture</span>
      </header>
      <h2 className="my-4 font-[Georgia] text-4xl italic">
        Villa Sol{" "}
        <span className="float-right font-mono text-sm not-italic">
          01 / 02
        </span>
      </h2>
      <div className="relative focus-within:outline-2">
        {house(false)}
        <div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
        >
          {house(true)}
        </div>
        <div
          style={{ left: split + "%" }}
          className="absolute inset-y-0 w-0.5 bg-[#bd381d]"
        >
          <span className="absolute top-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-[#bd381d] text-white">
            ↔
          </span>
        </div>
        <input
          aria-label="Porsi sketsa"
          type="range"
          className="absolute inset-0 h-full w-full opacity-0 [&::-webkit-slider-thumb]:appearance-none appearance-none"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(+e.target.value)}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-xs uppercase">
        <span>Sketsa</span>
        <span>{split}%</span>
        <span>Render</span>
      </div>
    </section>
  );
}
