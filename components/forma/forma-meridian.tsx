import { useEffect, useState } from "react";

export default function FormaMeridian() {
  const cities = [
    ["CGK", "Jakarta", "Asia/Jakarta"],
    ["HND", "Tokyo", "Asia/Tokyo"],
    ["LHR", "London", "Europe/London"],
    ["JFK", "New York", "America/New_York"],
  ];
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const [, city, timeZone] = cities[index];
  const time = now.toLocaleTimeString("en-GB", { timeZone, hourCycle: "h23" });
  const [h, m, s] = time.split(":").map(Number);
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">05</b>Forma
        </span>
        <span>World time</span>
      </header>
      <div className="grid items-center gap-4 py-6 @lg:grid-cols-2">
        <svg
          viewBox="-155 -155 310 310"
          className="mx-auto w-full max-w-80"
          aria-hidden="true"
        >
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + i * 6 + ")"}
              stroke="currentColor"
              strokeWidth={i % 5 ? 1 : 7}
              d={i % 5 ? "M0 -150v10" : "M0 -150v28"}
            />
          ))}
          {[h * 30 + m / 2, m * 6 + s / 10, s * 6].map((angle, i) => (
            <path
              key={i}
              transform={"rotate(" + angle + ")"}
              d={["M0 14V-80", "M0 14V-116", "M0 32V-135"][i]}
              stroke={i === 2 ? "#bd381d" : "currentColor"}
              strokeWidth={[12, 7, 2][i]}
            />
          ))}
          <circle r="8" fill="#bd381d" />
        </svg>
        <div className="text-center">
          <h2 className="font-[Georgia] text-5xl italic">{city}</h2>
          <p className="my-3 font-mono text-3xl text-[#bd381d]">{time}</p>
          {now.toLocaleDateString("id-ID", { timeZone, dateStyle: "full" })}
        </div>
      </div>
      <div className="grid grid-cols-4 border-t">
        {cities.map(([code, name], i) => (
          <button
            key={code}
            aria-label={name}
            aria-pressed={i === index}
            className="font-mono aria-pressed:bg-[#191a17] aria-pressed:text-white"
            onClick={() => setIndex(i)}
          >
            {code}
          </button>
        ))}
      </div>
    </section>
  );
}
