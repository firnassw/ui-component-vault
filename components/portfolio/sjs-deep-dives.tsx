import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* SJS — Deep Dives case-study carousel (horizontal, snap)             */
/* Rebuild bersih dari sweetjusticesound.com/collabs (tanpa aset /     */
/* klien asli). Dua kartu studi kasus terbit + satu kartu Coming soon; */
/* panel hitam persegi dengan poster placeholder, panah melingkar.     */
/* ------------------------------------------------------------------ */

export type DeepDiveCard = {
  id: string;
  /** Kicker kecil di bawah panel, mis. "A Sweet Justice case study". */
  kicker: string;
  /** Judul besar kartu. */
  title: string;
  /** Deskripsi 2–3 baris. */
  description: string;
  /** Judul di dalam poster placeholder. */
  posterTitle: string;
  /** Warna awal gradien poster. */
  posterFrom: string;
  /** Warna akhir gradien poster. */
  posterTo: string;
  /** True untuk kartu "Coming soon!". */
  comingSoon: boolean;
  href: string;
};

export type SjsDeepDivesProps = {
  /** Label kecil di atas judul. */
  label?: string;
  /** Judul besar section. */
  heading?: string;
  /** Daftar kartu (default 2 terbit + 1 coming soon). */
  cards?: DeepDiveCard[];
};

const DEFAULT_CARDS: DeepDiveCard[] = [
  {
    id: "emberfall",
    kicker: "A Sweet Justice case study",
    title: "Emberfall",
    description:
      "How we built an adaptive score that follows the player from quiet embers to full blaze — 214 music stems, one seamless mix.",
    posterTitle: "EMBERFALL",
    posterFrom: "#D00934",
    posterTo: "#FF4400",
    comingSoon: false,
    href: "#",
  },
  {
    id: "neon-harbor",
    kicker: "A Sweet Justice case study",
    title: "Neon Harbor",
    description:
      "A rain-soaked city that never sleeps: layered ambience, neon hums and a score that shifts with the tide of the story.",
    posterTitle: "NEON HARBOR",
    posterFrom: "#006FFF",
    posterTo: "#00DB0F",
    comingSoon: false,
    href: "#",
  },
  {
    id: "coming-soon",
    kicker: "Next case study",
    title: "Coming soon!",
    description:
      "The next deep dive is being mixed right now — check back soon for a brand-new case study.",
    posterTitle: "COMING SOON",
    posterFrom: "#1A1A1A",
    posterTo: "#000000",
    comingSoon: true,
    href: "#",
  },
];

export default function SjsDeepDives({
  label = "Deep Dives",
  heading = "Deep dives.",
  cards = DEFAULT_CARDS,
}: SjsDeepDivesProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateEdges();
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const [firstWord, ...restWords] = heading.split(" ");

  return (
    <section className="w-full bg-[#FFFFFF] text-[#0D0809]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Header: label + heading kiri, panah kanan */}
        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0">
            <p>
              <span className="inline-block bg-[#FAD9DA] px-2 py-1 text-xs font-bold tracking-[0.18em] text-[#D00934] uppercase">
                {label}
              </span>
            </p>
            <h2 className="mt-5 text-[clamp(40px,6vw,72px)] leading-[0.95] font-extrabold tracking-tight">
              <span className="text-[#D00934]">{firstWord}</span>{" "}
              {restWords.join(" ")}
            </h2>
          </div>
          <div className="flex shrink-0 gap-2 pb-1">
            <button
              type="button"
              aria-label="Previous case study"
              disabled={atStart}
              onClick={() => scrollByCard(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0F0F0] text-[#D00934] transition-colors duration-200 not-disabled:hover:bg-[#D00934] not-disabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              disabled={atEnd}
              onClick={() => scrollByCard(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0F0F0] text-[#D00934] transition-colors duration-200 not-disabled:hover:bg-[#D00934] not-disabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card) => (
            <article
              key={card.id}
              className="w-[86vw] max-w-[566px] shrink-0 snap-start"
            >
              {/* Black square panel + poster */}
              <div className="flex aspect-[755/870] w-full items-center justify-center bg-[#000000]">
                <div
                  className={`flex aspect-[560/675] w-[74%] flex-col items-center justify-center gap-3 px-4 text-center ${
                    card.comingSoon ? "border-2 border-dashed border-white/40" : ""
                  }`}
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${card.posterFrom}, ${card.posterTo})`,
                  }}
                >
                  <span className="text-[11px] font-bold tracking-[0.25em] text-white/70 uppercase">
                    Sweet Justice Sound
                  </span>
                  <span className="text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl">
                    {card.posterTitle}
                  </span>
                </div>
              </div>

              {/* Content below the panel */}
              <p className="mt-5 text-[11px] font-bold tracking-[0.18em] text-[#D00934] uppercase">
                {card.kicker}
              </p>
              <h3 className="mt-2 text-3xl leading-none font-extrabold tracking-tight sm:text-4xl">
                {card.title}
              </h3>
              <p className="mt-2 max-w-md text-base leading-relaxed text-[#555555]">
                {card.description}
              </p>
              <div className="mt-4">
                {card.comingSoon ? (
                  <span
                    aria-disabled="true"
                    className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-full bg-[#F0F0F0] opacity-40"
                  >
                    <ArrowUpRight className="h-5 w-5 text-[#999999]" />
                  </span>
                ) : (
                  <a
                    href={card.href}
                    onClick={(event) => event.preventDefault()}
                    aria-label={`Read the ${card.title} case study`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0F0F0] text-[#D00934] transition-colors duration-200 hover:bg-[#D00934] hover:text-white"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
