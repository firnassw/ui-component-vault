// Logo strip — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

export type EthiackLogoStripProps = { logos?: string[] };

export default function EthiackLogoStrip({ logos = ["NORTHWIND", "HELIX", "VAULTIQ", "ORBITAL", "KITE LABS", "FERN&CO", "DATAPORT", "SIGNAL"] }: EthiackLogoStripProps) {
  const row = [...logos, ...logos];
  return (
    <section className="font-ethiack overflow-hidden border-y border-[#FFFFFF]/10 bg-[#041613] px-6 py-10">
      <style>{`@keyframes ethiack-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-[#CFF7D8]/60">trusted by placeholder teams</p>
      <div className="group overflow-hidden">
        <div className="flex w-max items-center gap-16 pr-16 group-hover:[animation-play-state:paused]" style={{ animation: "ethiack-marquee 28s linear infinite" }}>
          {row.map((logo, i) => (
            <span key={i} className="font-ethiack-pixel whitespace-nowrap text-xl tracking-wide text-[#FFFFFF]/60">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
