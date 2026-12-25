import { useState } from "react";

export default function FormaCinema() {
  const [seats, setSeats] = useState(["C5", "C6"]);
  const taken = ["A3", "B6", "B7", "C2", "D3", "D4", "E7"];
  function toggle(id: string) {
    setSeats((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].sort(),
    );
  }
  return (
    <section className="@container mx-auto w-full max-w-5xl bg-[#f6f2e9] p-[4%] font-sans text-[#191a17] accent-[#bd381d] [color-scheme:light] [&_button]:cursor-pointer [&_button]:transition-colors [&_button:hover]:underline [&_input]:min-w-0 [&_input]:cursor-pointer [&_button]:min-h-10 motion-reduce:[&_*]:transition-none">
      <header className="flex items-center justify-between border-b border-current pb-3 font-mono text-xs uppercase tracking-widest">
        <span>
          <b className="mr-2 bg-[#bd381d] px-2 py-1 text-white">07</b>Forma
        </span>
        <span>Screening room</span>
      </header>
      <div className="my-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-[Georgia] text-4xl italic">Sore di Roma</h2>
        <span className="font-mono text-sm">Studio 02 · 19.30</span>
      </div>
      <div className="mx-auto max-w-md">
        <div className="rounded-[50%] border-t-2 py-2 text-center font-mono text-xs uppercase tracking-[.4em]">
          Layar
        </div>
        {["A", "B", "C", "D", "E"].map((row) => (
          <div key={row} className="flex items-center gap-[1%]">
            {Array.from({ length: 8 }, (_, i) => {
              const id = row + (i + 1);
              return (
                <button
                  key={id}
                  disabled={taken.includes(id)}
                  aria-pressed={seats.includes(id)}
                  onClick={() => toggle(id)}
                  className={
                    "min-w-0 flex-1 py-1 font-mono text-xs disabled:cursor-default disabled:opacity-40 " +
                    (i === 4 ? "ml-[6%] " : "") +
                    (seats.includes(id) ? "text-white" : "")
                  }
                >
                  <span
                    className={
                      "block rounded-t-lg border-b-4 py-1.5 " +
                      (taken.includes(id)
                        ? "bg-[#a09c91]"
                        : seats.includes(id)
                          ? "border-[#802611] bg-[#bd381d]"
                          : "border-[#b6b1a6] bg-[#e4dfd5]")
                    }
                  >
                    {id}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
        <p className="my-4 text-center text-xs">
          □ Tersedia　<span className="text-[#bd381d]">■ Pilihanmu</span>　
          <span className="text-[#69665f]">■ Terisi</span>
        </p>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
        <output>
          {seats.length} tiket ·{" "}
          <b>Rp{(seats.length * 55000).toLocaleString("id-ID")}</b>
        </output>
        <button onClick={() => setSeats([])}>Kosongkan</button>
      </footer>
    </section>
  );
}
