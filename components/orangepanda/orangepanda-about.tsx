import { Image } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — About                                               */
/* Rebuild bersih dari orangepanda.nl (tanpa foto asli).               */
/* Section putih: heading h-l dua baris, bio founders di kiri,        */
/* tile placeholder foto founders di kanan dengan caption.            */
/* ------------------------------------------------------------------ */

export type OrangePandaAboutProps = {
  /** Baris pertama heading (default "We Create Worlds You"). */
  headingLineOne?: string;
  /** Baris kedua heading (default "Can Take Home"). */
  headingLineTwo?: string;
  /** Paragraf bio founders. */
  bio?: string;
  /** Caption di bawah media. */
  caption?: string;
  /** Label di dalam tile placeholder media. */
  mediaLabel?: string;
};

export default function OrangePandaAbout({
  headingLineOne = "We Create Worlds You",
  headingLineTwo = "Can Take Home",
  bio = "Sebastiaan Duong & Rudy Elerie are the driving force behind Orange Panda, shaping the vision, concepts and direction behind each collection. They bring ideas, stories and creative expertise together to create original lenticular collections and custom products for museums, attractions, destinations and brands.",
  caption = "Sebastiaan Duong & Rudy Elerie, founders of Orange Panda",
  mediaLabel = "Sebastiaan Duong & Rudy Elerie",
}: OrangePandaAboutProps) {
  return (
    <section
      id="about"
      className="font-orangepanda w-full bg-[#FFFFFF] px-5 py-20 text-[#000000] md:py-[8.75rem]"
    >
      <div className="flex flex-col gap-20">
        <h2 className="text-[30px] leading-[1.1] font-bold tracking-[-0.02em] md:text-[48px] md:tracking-[-0.04em]">
          {headingLineOne}
          <span className="block">{headingLineTwo}</span>
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-[3.75rem]">
          <p className="max-w-[35rem] text-[12px] leading-[1.4] font-medium tracking-[-0.01em] md:text-[14px]">
            {bio}
          </p>

          <figure>
            <div className="flex aspect-square flex-col items-center justify-center gap-4 overflow-hidden rounded-[0.3125rem] bg-[#F5F5F5] md:aspect-[1/1.5]">
              <Image
                className="h-10 w-10 text-[#000000]"
                aria-hidden="true"
              />
              <p className="px-6 text-center text-[12px] leading-[1.4] font-medium tracking-[-0.01em] md:text-[14px]">
                {mediaLabel}
              </p>
            </div>
            <figcaption className="mt-4 text-[12px] leading-[1.4] font-medium tracking-[-0.01em] md:text-[14px]">
              {caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
