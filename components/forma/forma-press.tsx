import { useId, useState } from "react";

export default function FormaPress() {
  const id = useId();
  const [angle, setAngle] = useState(23);
  const [offset, setOffset] = useState(48);
  const [ink, setInk] = useState(0);
  const inks = [
    ["Cinnabar", "#e84d28"],
    ["Cobalt", "#3854b7"],
    ["Moss", "#719553"],
  ];
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">06</b>Forma
        </span>
        <span>Print studio</span>
      </header>
      <div className="grid items-center gap-5 py-5 @lg:grid-cols-[2fr_1fr]">
        <svg viewBox="-220 -160 440 320" className="isolate w-full">
          <defs>
            <clipPath id={id}>
              <circle r="131" />
            </clipPath>
          </defs>
          {[-1, 1].map((side) => (
            <g
              key={side}
              transform={
                "translate(" +
                side * offset +
                " 0) rotate(" +
                side * angle +
                ")"
              }
              clipPath={"url(#" + id + ")"}
              className="mix-blend-multiply"
            >
              {Array.from({ length: 34 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 8 - 134}
                  y="-132"
                  height="264"
                  width="5"
                  fill={side < 0 ? "#191a17" : inks[ink][1]}
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="grid gap-4">
          <h2 className="font-[Georgia] text-4xl italic">Duotone</h2>
          <div className="flex gap-3">
            {inks.map(([name, color], i) => (
              <button
                key={name}
                aria-pressed={ink === i}
                aria-label={name}
                style={{ background: color }}
                className="size-10 rounded-full outline-offset-2 aria-pressed:outline-2"
                onClick={() => setInk(i)}
              />
            ))}
          </div>
          <span className="font-mono text-xs uppercase">{inks[ink][0]}</span>
          <label>
            Sudut · {angle}°
            <input
              className="block w-full"
              type="range"
              value={angle}
              onChange={(e) => setAngle(+e.target.value)}
              max="90"
            />
          </label>
          <label>
            Geser · {offset}
            <input
              className="block w-full"
              type="range"
              value={offset}
              onChange={(e) => setOffset(+e.target.value)}
              max="85"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
