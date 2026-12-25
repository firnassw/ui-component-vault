import { useState } from "react";

export default function FormaLume() {
  const [on, setOn] = useState(true);
  const [angle, setAngle] = useState(32);
  const [color, setColor] = useState(0);
  const finishes = [
    ["Paprika", "#d84724"],
    ["Pine", "#30594b"],
    ["Graphite", "#343435"],
  ];
  const [name, paint] = finishes[color];
  const x = 105 + 168 * Math.sin((angle * Math.PI) / 180);
  const y = 235 - 168 * Math.cos((angle * Math.PI) / 180);
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">10</b>Forma
        </span>
        <span>Object studies</span>
      </header>
      <div className="grid items-center gap-6 py-5 @lg:grid-cols-[3fr_2fr]">
        <svg className="w-full bg-[#ded9cc]" viewBox="0 0 400 340">
          {on && (
            <polygon
              points={[
                x - 64,
                y + 32,
                x + 64,
                y + 32,
                x + 121,
                307,
                x - 113,
                307,
              ].join(" ")}
              fill="#fff1b9"
            />
          )}
          <path d="M0 307H400" stroke="#191a17" />
          <ellipse
            cx="122"
            cy="307"
            rx="103"
            ry="6"
            fill="#191a17"
            opacity=".16"
          />
          <path
            d={"M105 301V235L" + x + " " + y}
            stroke="#191a17"
            strokeWidth="15"
            fill="none"
          />
          <circle cx="105" cy="235" r="18" fill={paint} />
          <circle cx="105" cy="235" r="6" />
          <path d="M36 307Q36 282 62 282H148Q174 282 174 307Z" fill={paint} />
          <g transform={"translate(" + x + " " + y + ")"}>
            <circle cy="30" r="22" fill={on ? "#fffef5" : "#aaa69b"} />
            <path fill={paint} d="M-71 34A71 71 0 0 1 71 34Z" />
            <path d="M-71 34H71" stroke="#191a17" strokeWidth="4" />
          </g>
        </svg>
        <div className="grid gap-5">
          <h2 className="font-[Georgia] text-5xl italic">Lume 01</h2>
          <p className="border-t pt-3 font-mono text-xs uppercase">
            Finishing / {name}
          </p>
          <div className="flex gap-3">
            {finishes.map(([label, hex], i) => (
              <button
                key={label}
                aria-label={label}
                aria-pressed={i === color}
                style={{ background: hex }}
                className="size-10 rounded-full outline-offset-2 aria-pressed:outline-2"
                onClick={() => setColor(i)}
              />
            ))}
          </div>
          <label>
            Sudut lengan · {angle}°
            <input
              className="block w-full"
              type="range"
              min="19"
              max="68"
              value={angle}
              onChange={(e) => setAngle(+e.target.value)}
            />
          </label>
          <button
            role="switch"
            aria-label="Lampu"
            aria-checked={on}
            className="flex justify-between bg-[#191a17] px-4 py-3 text-white"
            onClick={() => setOn(!on)}
          >
            Lampu <span>{on ? "● Nyala" : "○ Mati"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
