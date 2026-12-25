import { useState } from "react";

export default function FormaPlotter() {
  const [count, setCount] = useState(48);
  const [width, setWidth] = useState(52);
  const turns = Array.from({ length: count }, (_, i) => (i * 360) / count);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -200 400 400">' +
    turns
      .map(
        (angle) =>
          '<ellipse cy="-78" rx="' +
          width +
          '" ry="104" transform="rotate(' +
          angle +
          ')" fill="none" stroke="#bd381d"/>',
      )
      .join("") +
    "</svg>";
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">01</b>Forma
        </span>
        <span>Drawing instrument</span>
      </header>
      <div className="grid items-center gap-5 @lg:grid-cols-[3fr_2fr]">
        <svg
          viewBox="-200 -200 400 400"
          className="w-full"
          aria-label="Pola orbit"
        >
          {turns.map((angle) => (
            <ellipse
              key={angle}
              cy="-78"
              rx={width}
              ry="104"
              transform={"rotate(" + angle + ")"}
              fill="none"
              stroke="#bd381d"
            />
          ))}
        </svg>
        <div className="grid gap-5">
          <h2 className="font-[Georgia] text-5xl italic">Orbit.</h2>
          <label>
            Kelopak <span className="float-right font-mono">{count}</span>
            <input
              className="block w-full"
              type="range"
              min="6"
              max="90"
              value={count}
              onChange={(e) => setCount(+e.target.value)}
            />
          </label>
          <label>
            Lebar <span className="float-right font-mono">{width}</span>
            <input
              className="block w-full"
              type="range"
              min="8"
              max="120"
              value={width}
              onChange={(e) => setWidth(+e.target.value)}
            />
          </label>
          <a
            className="bg-[#191a17] p-3 text-center text-white hover:bg-[#bd381d]"
            download="orbit.svg"
            href={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)}
          >
            Unduh SVG ↓
          </a>
        </div>
      </div>
    </section>
  );
}
