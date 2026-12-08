import { useState } from "react";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Collections                                          */
/* Rebuild bersih dari orangepanda.nl (tanpa video / aset asli).       */
/* Section putih: heading + intro, lalu 4 kartu koleksi yang           */
/* selang-seling kiri/kanan; tiap media tile placeholder punya         */
/* efek tilt 3D ringan mengikuti mouse saat hover, dan di bawah        */
/* daftar ada slot "escape" bergaris putus-putus.                      */
/* ------------------------------------------------------------------ */

export type OrangePandaCollection = {
  /** Judul koleksi. */
  title: string;
  /** Rasio media: horizontal 1.40562 atau vertikal 1/1.5. */
  orientation: "horizontal" | "vertical";
};

export type OrangePandaCollectionsProps = {
  /** Heading section. */
  heading?: string;
  /** Paragraf pengantar di bawah heading. */
  intro?: string;
  /** Daftar 4 koleksi. */
  collections?: OrangePandaCollection[];
  /** Teks slot escape. */
  escapeText?: string;
  /** Label link di slot escape. */
  escapeLinkLabel?: string;
  /** Href link di slot escape. */
  escapeLinkHref?: string;
};

const DEFAULT_COLLECTIONS: OrangePandaCollection[] = [
  { title: "Tokyo Future Wave", orientation: "horizontal" },
  { title: "After The Great Wave by Hokusai", orientation: "vertical" },
  { title: "Gnomes Forest", orientation: "horizontal" },
  { title: "Parisboys the Champs-Élysées", orientation: "vertical" },
];

/** Tile placeholder dengan tilt 3D ringan mengikuti posisi mouse. */
function TiltTile({
  orientation,
  title,
}: {
  orientation: "horizontal" | "vertical";
  title: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="img"
      aria-label={`${title} — preview placeholder`}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 6, ry: px * 8 });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: hovered ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
      }}
      className={`flex w-full flex-col items-center justify-center gap-3 rounded-[5px] bg-[#F5F5F5] text-[#000000] ${
        orientation === "horizontal" ? "aspect-[1.40562/1]" : "aspect-[2/3]"
      }`}
    >
      <ImageIcon className="h-8 w-8" aria-hidden="true" />
      <p className="text-[10px] leading-none tracking-[0.2em] uppercase opacity-60">
        Preview placeholder
      </p>
    </div>
  );
}

export default function OrangePandaCollections({
  heading = "Every story demands a different visual language",
  intro = "From fine art and cultural destinations to attractions, city brands and future-facing concepts, every collection is designed around its own audience and experience.",
  collections = DEFAULT_COLLECTIONS,
  escapeText = "This magnet is on the move. Catch it if you can.",
  escapeLinkLabel = "Explore the collection",
  escapeLinkHref = "#",
}: OrangePandaCollectionsProps) {
  return (
    <section
      id="products"
      className="font-orangepanda bg-[#FFFFFF] px-6 py-20 text-center text-[#000000] lg:py-[8.75rem]"
    >
      {/* Atas: heading + intro */}
      <div className="space-y-6">
        <h2 className="mx-auto max-w-4xl text-[30px] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[48px] sm:tracking-[-0.04em]">
          {heading}
        </h2>
        <p className="mx-auto max-w-[35rem] text-[14px] leading-[1.4] font-medium">
          {intro}
        </p>
      </div>

      {/* Daftar kartu selang-seling */}
      <div className="mx-auto mt-20 max-w-5xl space-y-[3.75rem] text-left">
        {collections.map((collection, index) => (
          <article
            key={collection.title}
            className={`w-full max-w-[25rem] ${index % 2 === 1 ? "ml-auto" : ""}`}
          >
            <TiltTile
              orientation={collection.orientation}
              title={collection.title}
            />
            <h3 className="mt-4 text-[24px] leading-[1.2] font-semibold tracking-[-0.025em]">
              {collection.title}
            </h3>
          </article>
        ))}

        {/* Slot escape */}
        <div className="rounded-[8px] border border-dashed border-[#000000] p-[32px] text-center">
          <p className="text-[14px] leading-[1.4] font-medium">
            {escapeText}
          </p>
          <a
            href={escapeLinkHref}
            className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold underline underline-offset-4"
          >
            {escapeLinkLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
