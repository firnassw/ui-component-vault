import { useState } from "react";

export default function FormaSpecimen() {
  const [word, setWord] = useState("Forma");
  const [serif, setSerif] = useState(true);
  const [italic, setItalic] = useState(true);
  const [space, setSpace] = useState(-4);
  const font = serif ? "Georgia" : "Arial";
  const sample = word.trim() || "Aa";
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">03</b>Forma
        </span>
        <span>Type foundry</span>
      </header>
      <div className="my-5 overflow-hidden bg-[#ec5939] px-5 py-4">
        <div className="flex justify-between font-mono text-xs uppercase">
          <span>
            {font} / {italic ? "Italic" : "Regular"}
          </span>
          <span>Specimen 03</span>
        </div>
        <h2
          className="my-6 flex h-[35cqw] items-center justify-center whitespace-nowrap border-y border-black/40 font-normal"
          style={{
            fontFamily: font,
            fontSize:
              Math.min(32, 83 / (sample.length * (0.92 + space / 100))) + "cqw",
            fontStyle: italic ? "italic" : "normal",
            letterSpacing: space / 100 + "em",
          }}
        >
          {sample}
        </h2>
        <p className="font-mono text-xs uppercase">Tracking {space / 100} em</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <input
          aria-label="Teks poster"
          maxLength={18}
          className="w-32 grow border-b py-2 text-lg"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
        <button onClick={() => setSerif(!serif)}>
          {serif ? "Serif" : "Sans"} ↻
        </button>
        <button
          aria-pressed={italic}
          className="px-3 font-[Georgia] italic aria-pressed:bg-black aria-pressed:text-white"
          onClick={() => setItalic(!italic)}
        >
          Italic
        </button>
        <input
          aria-label="Jarak huruf"
          type="range"
          min="-8"
          max="18"
          value={space}
          onChange={(e) => setSpace(+e.target.value)}
        />
      </div>
    </section>
  );
}
