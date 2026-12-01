import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Warna latar placeholder tiap slide (tanpa foto asli situs). */
const DEFAULT_SLIDES = ["#EDEDEA", "#E4E2DD", "#D8D5CE"];

type MaguguProductCardProps = {
  /** Nama produk, ditampilkan serif kapital. */
  name?: string;
  /** Harga, mis. "€744,00". */
  price?: string;
  /** Warna latar placeholder tiap slide carousel. */
  slides?: string[];
  /** Dipanggil saat tombol Quick View diklik. */
  onQuickView?: () => void;
};

export default function MaguguProductCard({
  name = "KIWI KNITTED FRINGE DRESS",
  price = "€744,00",
  slides = DEFAULT_SLIDES,
  onQuickView,
}: MaguguProductCardProps) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(count - 1, i + 1));
  }

  return (
    <article className="group bg-white font-sans text-[#111111]">
      <div
        className="relative aspect-[3/4] overflow-hidden"
        style={{ backgroundColor: slides[index] }}
      >
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#111111]/40 uppercase">
            Slide {index + 1} / {count}
          </span>
        </span>
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous slide"
          className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white text-[#111111] opacity-0 transition group-hover:opacity-100 disabled:opacity-40"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={index === count - 1}
          aria-label="Next slide"
          className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white text-[#111111] opacity-0 transition group-hover:opacity-100 disabled:opacity-40"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div
        className="flex items-center justify-center gap-2 pt-3"
        role="tablist"
        aria-label="Slides"
      >
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 w-1.5 transition ${
              i === index ? "bg-[#111111]" : "bg-[#111111]/25"
            }`}
          />
        ))}
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <h2 className="font-magugu-display text-base leading-snug uppercase">
          {name}
        </h2>
        <p className="shrink-0 text-sm">{price}</p>
      </div>
      <button
        type="button"
        onClick={onQuickView}
        className="mt-2 text-xs font-semibold tracking-[0.18em] uppercase underline underline-offset-4 opacity-0 transition group-hover:opacity-100 hover:opacity-70 focus-visible:opacity-100"
      >
        Quick View
      </button>
    </article>
  );
}
