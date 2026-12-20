// Products — rebuild bersih (clean room) dari grid produk Slate; teks placeholder, tanpa aset asli.
// Tujuh kartu produk berikon lucide dengan chip warna palet dan badge New pada Media Hub.

import {
  Captions,
  Clapperboard,
  FolderOpen,
  LayoutTemplate,
  Palette,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type SlateProduct = {
  name: string;
  description: string;
  color: string;
  badge?: string;
};

export type SlateProductsProps = {
  title?: string;
  products?: SlateProduct[];
};

const FONT = "'Outfit', system-ui, sans-serif";

const ICONS: Record<string, LucideIcon> = {
  Rio: Sparkles,
  "Brand Hub": Palette,
  Collaboration: Users,
  "Media Hub": FolderOpen,
  "Creation Studio": Clapperboard,
  "Branded Templates": LayoutTemplate,
  Captions: Captions,
};

const DEFAULT_PRODUCTS: SlateProduct[] = [
  { name: "Rio", description: "The AI editor that cuts, captions and brands video from a single prompt.", color: "#00B72B" },
  { name: "Brand Hub", description: "Logos, colors, fonts and voice — defined once, applied everywhere.", color: "#E1FF04" },
  { name: "Collaboration", description: "Comment, review and approve where the work is made.", color: "#14C8FF" },
  { name: "Media Hub", description: "Search every photo and clip by what's in it, not its file name.", color: "#F8ED34", badge: "New" },
  { name: "Creation Studio", description: "A canvas built for feeds — resize once, publish everywhere.", color: "#FF91FB" },
  { name: "Branded Templates", description: "Locked layouts anyone can publish from without going off brand.", color: "#E4C3FF" },
  { name: "Captions", description: "Animated, accurate captions in your brand style, automatically.", color: "#14C8FF" },
];

export default function SlateProducts({
  title = "Everything your marketing team creates, in one place.",
  products = DEFAULT_PRODUCTS,
}: SlateProductsProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-white text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="max-w-[820px] text-[36px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">{title}</h2>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => {
            const Icon = ICONS[product.name] ?? Sparkles;
            return (
              <li key={product.name}>
                <a
                  href="#"
                  className="group flex h-full flex-col rounded-[28px] bg-[#F5F5F4] p-7 transition hover:-translate-y-1 hover:bg-[#0D2E30] hover:text-white"
                >
                  <span className="flex items-start justify-between">
                    <span
                      className="grid h-14 w-14 place-items-center rounded-2xl text-[#0D2E30]"
                      style={{ backgroundColor: product.color }}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    {product.badge && (
                      <span className="rounded-full bg-[#00B72B] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                        {product.badge}
                      </span>
                    )}
                  </span>
                  <span className="mt-6 text-[21px] font-extrabold tracking-tight">{product.name}</span>
                  <span className="mt-2 text-[15px] leading-relaxed opacity-70">{product.description}</span>
                </a>
              </li>
            );
          })}
          <li className="flex items-center rounded-[28px] bg-[#E1FF04] p-7">
            <p className="text-[21px] font-extrabold leading-tight tracking-tight">
              One workspace.
              <br />
              Every post on brand.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
