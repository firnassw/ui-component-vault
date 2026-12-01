export type MaguguTile = {
  /** Judul ubin, ditampilkan serif kapital besar. */
  title: string;
  /** Satu kalimat deskripsi di bawah ubin. */
  description: string;
  /** Label CTA teks bergaris bawah, mis. "SHOP" atau "PRE-ORDER". */
  ctaLabel: string;
  /** Warna latar penuh ubin (hex). */
  bg: string;
  /** true = teks putih (ubin gelap), false = teks hitam (ubin terang). */
  dark?: boolean;
};

const DEFAULT_TILES: MaguguTile[] = [
  {
    title: "FAIR PLAY",
    description:
      "Two interpretations of our new Esther Shirt Dress in contrasting colours.",
    ctaLabel: "SHOP",
    bg: "#C7D0D6",
  },
  {
    title: "CRACKING FORM",
    description:
      "Delicate white cracks across a deep red surface, printed and pleated over small tucks.",
    ctaLabel: "PRE-ORDER",
    bg: "#7A1E14",
    dark: true,
  },
  {
    title: "INNER CIRCLE",
    description:
      "A small symbol of a larger sisterhood. The Sisterhood Coin Brooch.",
    ctaLabel: "SHOP",
    bg: "#F2D8D5",
  },
  {
    title: "NATURAL SELECTION",
    description:
      "Inspired by the sundew plant, a sculptural pleated cape and matching skirt.",
    ctaLabel: "PRE-ORDER",
    bg: "#C9CFC0",
  },
];

/** Lebar tiap ubin di grid 12 kolom desktop: 7 / 5 / 5 / 7 (tak beraturan). */
const SPAN_CLASSES = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

type MaguguEditorialMosaicProps = {
  /** Ubin mosaik (default 4 ubin contoh di atas). */
  tiles?: MaguguTile[];
};

export default function MaguguEditorialMosaic({
  tiles = DEFAULT_TILES,
}: MaguguEditorialMosaicProps) {
  return (
    <section className="bg-white font-sans text-[#111111]">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {tiles.map((tile, i) => (
          <article
            key={tile.title}
            style={{ backgroundColor: tile.bg }}
            className={`flex min-h-[320px] flex-col justify-between p-8 lg:min-h-[420px] lg:p-12 ${
              SPAN_CLASSES[i % SPAN_CLASSES.length]
            } ${tile.dark ? "text-white" : "text-[#111111]"}`}
          >
            <h2 className="font-magugu-display text-4xl leading-[1.05] uppercase lg:text-5xl">
              {tile.title}
            </h2>
            <div>
              <p className="mt-6 max-w-md text-sm leading-relaxed">
                {tile.description}
              </p>
              <a
                href="#"
                className="mt-6 inline-block text-xs font-semibold tracking-[0.18em] uppercase underline underline-offset-4 transition hover:opacity-70"
              >
                {tile.ctaLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
