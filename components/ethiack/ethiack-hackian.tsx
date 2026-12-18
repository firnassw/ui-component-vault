// Hackian — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

export type EthiackHackianProps = { lineOne?: string; lineTwo?: string; cardTitle?: string; cardText?: string; supporting?: string };

export default function EthiackHackian({ lineOne = "MEET THE", lineTwo = "HACKIAN", cardTitle = "Your autonomous hacker", cardText = "Placeholder card copy describing an always-on agent that probes, validates, and reports real exposure.", supporting = "Autonomous. Relentless. Continuous." }: EthiackHackianProps) {
  return (
    <section className="font-ethiack overflow-hidden bg-[#CFF7D8] px-6 py-20 text-[#041613] md:py-32" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(4,22,19,0.07) 0 1px, transparent 1px 72px), repeating-linear-gradient(90deg, rgba(4,22,19,0.07) 0 1px, transparent 1px 72px)" }}>
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.35em]">{"// the agent"}</p>
        <h2 className="font-ethiack-pixel flex flex-wrap items-baseline justify-between gap-x-8 text-6xl leading-none md:text-[170px]"><span>{lineOne}</span></h2>
        <h2 className="font-ethiack-pixel flex flex-wrap items-baseline justify-between gap-x-8 text-6xl leading-none md:text-[170px]"><span className="text-[#63F28A]" style={{ WebkitTextStroke: "2px #041613" }}>{lineTwo}</span></h2>
        <div className="mt-14 grid items-end gap-10 md:grid-cols-[1fr_auto_1fr]">
          <div className="max-w-sm rounded-[24px] bg-[#63F28A] p-7">
            <h3 className="text-2xl font-bold">{cardTitle}</h3>
            <p className="mt-3 leading-relaxed text-[#041613]/80">{cardText}</p>
          </div>
          <div aria-hidden className="mx-auto">
            <div className="mx-auto h-8 w-2 bg-[#041613]" />
            <div className="grid h-44 w-44 place-items-center rounded-[28px] border-4 border-[#041613] bg-[#07110F]">
              <div className="flex gap-6">
                <span className="h-9 w-9 rounded-[8px] bg-[#63F28A]" /><span className="h-9 w-9 rounded-[8px] bg-[#63F28A]" />
              </div>
            </div>
            <div className="mx-auto mt-3 flex w-32 justify-between"><span className="h-3 w-10 rounded bg-[#FF1F2C]" /><span className="h-3 w-10 rounded bg-[#041613]" /></div>
          </div>
          <p className="font-mono text-sm uppercase leading-loose tracking-[0.25em] md:text-right">{supporting}</p>
        </div>
      </div>
    </section>
  );
}
