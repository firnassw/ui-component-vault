import { useRef, useState } from "react";

export default function FormaEasing() {
  const [values, setValues] = useState([0.22, 0.9, 0.42, 1]);
  const [status, setStatus] = useState("Salin CSS");
  const dot = useRef<HTMLSpanElement>(null);
  const [x, y, u, v] = values.map((n) => n * 240);
  const css = "cubic-bezier(" + values.join(", ") + ")";
  function play() {
    const el = dot.current;
    if (!el?.parentElement) return;
    const dx = el.parentElement.clientWidth - el.offsetWidth;
    el.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(" + dx + "px)" },
      ],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 1400,
        easing: css,
        fill: "forwards",
      },
    );
  }
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">09</b>Forma
        </span>
        <span>Motion studio</span>
      </header>
      <div className="grid items-center gap-5 py-5 @lg:grid-cols-2">
        <svg viewBox="-15 -15 270 270" className="mx-auto w-full max-w-80">
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              stroke="#d7d0c2"
              d={"M0 " + i * 24 + "h240M" + i * 24 + " 0v240"}
            />
          ))}
          <path
            stroke="#bd381d"
            fill="none"
            d={
              "M0 240L" + x + " " + (240 - y) + "M240 0L" + u + " " + (240 - v)
            }
          />
          <path
            d={["M0 240 C", x, 240 - y, u, 240 - v, 240, 0].join(" ")}
            stroke="#191a17"
            strokeWidth="4"
            fill="none"
          />
          <circle cx={x} cy={240 - y} r="7" fill="#bd381d" />
          <circle cx={u} cy={240 - v} r="7" fill="#bd381d" />
        </svg>
        <div className="grid gap-4">
          <h2 className="font-[Georgia] text-4xl italic">Motion curve</h2>
          {values.map((n, i) => (
            <label
              key={i}
              className="flex items-center gap-4 font-mono text-sm"
            >
              {["X1", "Y1", "X2", "Y2"][i]}
              <input
                className="flex-1"
                type="range"
                min="0"
                max="1"
                step=".01"
                value={n}
                onChange={(e) => {
                  setValues(
                    values.map((old, j) => (j === i ? +e.target.value : old)),
                  );
                  setStatus("Salin CSS");
                }}
              />
              {n.toFixed(2)}
            </label>
          ))}
          <code className="select-all text-sm">{css}</code>
          <div className="flex gap-4">
            <button className="bg-[#191a17] px-4 text-white" onClick={play}>
              Putar ▶
            </button>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(css);
                  setStatus("Tersalin");
                } catch {
                  setStatus("Pilih teks CSS di atas");
                }
              }}
            >
              {status}
            </button>
          </div>
        </div>
      </div>
      <div className="mb-3 border-b">
        <span
          ref={dot}
          className="block size-5 translate-y-1/2 rounded-full bg-[#bd381d]"
        />
      </div>
    </section>
  );
}
