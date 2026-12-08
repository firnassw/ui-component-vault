import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Hero                                                */
/* Rebuild bersih dari orangepanda.nl (tanpa aset / WebGL asli).       */
/* Section 100svh: headline "Flat becomes magic", subcopy, CTA,       */
/* tile kartu lenticular placeholder dengan tilt mengikuti mouse,      */
/* dan wordmark raksasa "Orange Panda" yang terpotong di bawah.        */
/* ------------------------------------------------------------------ */

export type OrangePandaHeroProps = {
  /** Headline utama (default "Flat becomes magic"). */
  headline?: string;
  /** Subcopy di bawah headline. */
  subcopy?: string;
  /** Label tombol primer (default "Contact us"). */
  primaryLabel?: string;
  /** Label tautan sekunder (default "Explore collections"). */
  secondaryLabel?: string;
  /** Wordmark raksasa di bawah (default "Orange Panda"). */
  wordmark?: string;
  /** Caption di dalam tile kartu (default "Lenticular card — move your cursor"). */
  tileCaption?: string;
};

export default function OrangePandaHero({
  headline = "Flat becomes magic",
  subcopy = "Turning art, stories and ideas into premium lenticular products for museums, attractions, destinations and retail brands.",
  primaryLabel = "Contact us",
  secondaryLabel = "Explore collections",
  wordmark = "Orange Panda",
  tileCaption = "Lenticular card — move your cursor",
}: OrangePandaHeroProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 10 });
  }

  return (
    <section className="font-orangepanda relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FFFFFF] p-4 text-[#000000] sm:p-5">
      {/* Atas: headline + subcopy + CTA */}
      <div>
        <h1 className="max-w-[450px] text-[44px] leading-[0.9] font-bold tracking-[-0.04em] sm:text-[75px]">
          {headline}
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed font-medium">
          {subcopy}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href="#contact"
            className="rounded-[2px] bg-[#000000] px-[10px] py-[5px] text-sm font-medium text-[#FFFFFF]"
          >
            {primaryLabel}
          </a>
          <a
            href="#products"
            className="group inline-flex items-center gap-1.5 text-sm font-medium"
          >
            {secondaryLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Tengah: tile kartu 3D placeholder dengan tilt mengikuti mouse */}
      <div
        className="mx-auto my-10 w-full max-w-[420px]"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div
          className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-[5px] bg-[#F5F5F5] transition-transform duration-150 ease-out"
          style={{
            transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            filter: "drop-shadow(0 8px 24px #0000002E)",
          }}
        >
          <Layers
            className="h-16 w-16 text-[#000000]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="px-6 text-center text-[12px] leading-snug font-medium tracking-[0.14em] uppercase">
            {tileCaption}
          </p>
        </div>
      </div>

      {/* Bawah: wordmark raksasa, terpotong di bawah */}
      <p
        aria-hidden="true"
        className="-mb-10 min-w-[100vw] text-center text-[90px] leading-none font-bold tracking-[-0.03em] whitespace-nowrap sm:-mb-20 sm:text-[216px]"
      >
        {wordmark}
      </p>
    </section>
  );
}
