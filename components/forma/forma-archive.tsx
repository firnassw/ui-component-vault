import { useState } from "react";

export default function FormaArchive() {
  const [index, setIndex] = useState(0);
  const prints = [
    ["Nusa", "Bali", "#f7b352"],
    ["Lereng", "Bromo", "#e96b49"],
    ["Arcade", "Bandung", "#a1b8d2"],
  ];
  const [title, city, paper] = prints[index];
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">08</b>Forma
        </span>
        <span>Exhibition index</span>
      </header>
      <div className="grid items-center gap-6 py-5 @lg:grid-cols-[4fr_5fr]">
        <div
          style={{ background: paper }}
          className="mx-auto w-full max-w-xs p-4 text-center"
        >
          <h2 className="font-[Georgia] text-5xl italic">{title}</h2>
          <svg className="my-4 w-full" viewBox="0 0 260 230">
            <circle cx="130" cy="88" r="67" fill="#fff2d4" />
            {Array.from({ length: 10 }, (_, i) =>
              index === 2 ? (
                <path
                  key={i}
                  d="M12 260V124A118 118 0 0 1 248 124V260"
                  fill="none"
                  stroke="#191a17"
                  strokeWidth="7"
                  transform={
                    "translate(" +
                    i * 12 +
                    " " +
                    i * 13 +
                    ") scale(" +
                    (1 - i * 0.09) +
                    " 1)"
                  }
                />
              ) : (
                <path
                  key={i}
                  d={
                    index === 0
                      ? "M0 109Q32 88 65 109T130 109T195 109T260 109V121Q228 142 195 121T130 121T65 121T0 121Z"
                      : "M0 112L72 47 131 110 181 70 260 142V159L181 87 131 127 72 64 0 129Z"
                  }
                  fill="#191a17"
                  transform={"translate(0 " + i * (index === 0 ? 16 : 22) + ")"}
                />
              ),
            )}
          </svg>
          <p className="font-mono text-xs uppercase tracking-[.25em]">
            {city} · Indonesia
          </p>
        </div>
        <div className="grid">
          {prints.map(([name, place], i) => (
            <button
              key={name}
              className="flex items-center gap-4 border-b border-black/25 py-4 aria-pressed:text-[#bd381d]"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="font-mono text-xs">0{i + 1}</span>
              <span className="font-[Georgia] text-3xl italic">{name}</span>
              <span className="ml-auto text-xs">{place}</span>
            </button>
          ))}
          <div className="mt-4 flex justify-between text-3xl">
            <button
              aria-label="Sebelumnya"
              onClick={() => setIndex((index + 2) % 3)}
            >
              ←
            </button>
            <button
              aria-label="Berikutnya"
              onClick={() => setIndex((index + 1) % 3)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
