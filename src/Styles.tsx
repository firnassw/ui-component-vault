import { useResultsStart } from "./usePageScroll";
import { useEffect, useRef, useState } from "react";
import CatalogSearch from "./CatalogSearch";
import { useNearViewport } from "./useNearViewport";
import { ArrowUpRight, Copy, X } from "lucide-react";
import SiteShell from "./SiteShell";
import "./styles.css";

// Curated specimens. Palette and font labels follow the corresponding hero entries.
const collection = [
  { name: "Agats", category: "Playful", font: "Anton / Archivo", site: "agats", colors: ["#0F7A55", "#F3F0EA", "#FF9EC4", "#1D2B25"] },
  { name: "MentalEdge", category: "Editorial", font: "Silk Serif / Archivo", site: "mentaledge", colors: ["#3F409E", "#F7F3EA", "#2F2F80", "#23214F", "#1D1B3A"] },
  { name: "BooleanSequence", category: "Tech", font: "Grotesque sans / Monospace", site: "booleansequence", colors: ["#0A0A0A", "#FFFFFF", "#FF2A1A", "#9A9A9A"] },
  { name: "Portfolio", category: "Editorial", font: "Bricolage Grotesque / JetBrains Mono", site: "portfolio", colors: ["#F3F0E7", "#3A1FFF", "#121212", "#C2390F"] },
  { name: "Fine Acts", category: "Playful", font: "Grotesque sans / Italic script", site: "fineacts", colors: ["#D98BD8", "#050505", "#FFB7F5", "#FFFFFF", "#AFAFAF"] },
  { name: "Ethiack", category: "Tech", font: "Sans / Pixel display / Monospace", site: "ethiack", colors: ["#041613", "#63F28A", "#CFF7D8", "#07110F", "#FFFFFF", "#FF1F2C"] },
  { name: "Orange Panda", category: "Minimal", font: "Inter", site: "orangepanda", colors: ["#FFFFFF", "#000000", "#F5F5F5"] },
  { name: "6G Studio", category: "Tech", font: "Eurostile / Arial Narrow", site: "6g-studio", colors: ["#000000", "#FFFFFF", "#FF295E", "#7F7F7F"] },
  { name: "Ecommerce", category: "Minimal", font: "Inter / System UI", site: "ecommerce", colors: ["#E6E5E1", "#090809", "#C84A30", "#8A8780"] },  { name: "Dwell", category: "Editorial", font: "Serif display / Monospace", site: "dwell", colors: ["#373710", "#AAD1EE", "#F5F4ED", "#5D5D49", "#D1E5F4", "#161605"] },
  { name: "Koèsia", category: "Minimal", font: "Mundial / Saans", site: "koesia", colors: ["#FAF5EB", "#32322E", "#37231B", "#725740", "#B8B3AB", "#B6AD9E"] },
  { name: "Slate", category: "Playful", font: "Outfit", site: "slate", colors: ["#0D2E30", "#00B72B", "#F5F5F4", "#14C8FF", "#E1FF04", "#E4C3FF", "#FF91FB", "#F8ED34"] },
  { name: "Baseline", category: "Editorial", font: "Geist / Hedvig Letters Serif", site: "baseline", colors: ["#F6F6F6", "#040404", "#CDCDCD", "#6B6B6B", "#D9D9D9", "#131313"] },
  { name: "Bushkoppies", category: "Playful", font: "Nudge / Nudge Wide", site: "bushkoppies", colors: ["#FFFEE2", "#161615", "#F96D3D", "#E4B21F", "#2E64F8", "#8A8A7E"] },
  { name: "Autopilot", category: "Tech", font: "FK Grotesk", site: "autopilot", colors: ["#0D0D0D", "#F1F2F3", "#141414", "#222222", "#DCDDE0", "#3CBE69", "#EA384C"] },
  { name: "Vibe2Vibe", category: "Playful", font: "Inter / Silkscreen", site: "vibe2vibe", colors: ["#121418", "#EDF0F2", "#1E2125", "#C6F432", "#FF5F57", "#2F6FE0", "#FFB040", "#D7262E"] },
  { name: "Loopsii", category: "Playful", font: "Saans / Geist Mono / Caveat", site: "loopsii", colors: ["#1C1C1A", "#C4F041", "#E2F298", "#F6F6F4", "#73736E", "#F6D0C7", "#D0E5F2", "#0F6E57"] },
  { name: "Agence Norry", category: "Editorial", font: "Overused Grotesk / Instrument Serif", site: "norry", colors: ["#FFF1E9", "#570000", "#D6022D", "#210000", "#E9C9BC", "#FFFFFF"] },
  { name: "Avelion", category: "Editorial", font: "Cormorant Garamond / IBM Plex Sans / IBM Plex Mono", site: "avelion", colors: ["#0D0906", "#C9A44D", "#E8C874", "#F3DFA2", "#F5F4F1", "#8A6B25", "#181109", "#120D09"] },
  { name: "Rove", category: "Playful", font: "RoveOrbitGallant / Inter / Fragment Mono", site: "rove", colors: ["#6B00FF", "#1F004B", "#FDFAE9", "#FFABFC", "#0099FF", "#FFC308", "#53E6D3"] },
  { name: "Loket", category: "Playful", font: "Sofia Sans / Sofia Sans Extra Condensed", site: "loket", colors: ["#1B2A7A", "#FFE27A", "#F9C3D0", "#DDE3F5", "#C4261D", "#FFFFFF"] },
  { name: "Sanggar", category: "Playful", font: "Dela Gothic One / Atkinson Hyperlegible Next", site: "sanggar", colors: ["#8FCFC0", "#2A140C", "#F4A91F", "#B8281F", "#F7FBF8", "#2F7F73"] },
  { name: "Surya Aditya", category: "Editorial", font: "Plakat Grotesk", site: "surya", colors: ["#000000", "#FFFFFF", "#75FE4F"] },
  { name: "UZU", category: "Editorial", font: "PP Eiko / Neue Haas Grotesk Display / Noto Sans JP", site: "uzu", colors: ["#F2F2F2", "#020305", "#FF3C64", "#3C3C3C", "#D1D1D1", "#6A6A6A", "#2A2A2A"] },
  { name: "Oui Will", category: "Minimal", font: "Neue Montreal / Riccione Serial / PP Neue Montreal Mono", site: "ouiwill", colors: ["#060606", "#ECECEC", "#D9D9D9", "#878787", "#6B6C68", "#E94560", "#33FF96"] },
  { name: "Niice", category: "Editorial", font: "Suisse Intl / Suisse Intl Mono", site: "niice", colors: ["#353027", "#FCF9F5", "#E8E5E0", "#989084", "#F09490", "#DCC58C", "#E6D3FE", "#B8C4A6", "#C4CBDE"] },
  { name: "Adam Perlis", category: "Minimal", font: "Inter Variable / Geist Mono Variable", site: "adamperlis", colors: ["#FFFFFF", "#F5F5F2", "#161615", "#8A8A85", "#F2E97C", "#F2E6FC", "#9B4BDB", "#009DFF"] },
  { name: "LightOrigins", category: "Tech", font: "Geist / Geist Mono", site: "lightorigins", colors: ["#E3E2E0", "#101214", "#F13426", "#FF9F37", "#DED4E6", "#B8A5B8", "#596375"] },
  { name: "Vonder", category: "Minimal", font: "GT Canon / Zalando Sans", site: "vonder", colors: ["#8A939B", "#EFEEE9", "#0F0F0F", "#161616", "#0034DE", "#B16F31", "#F3F3F3"] },
  { name: "Fitosauna", category: "Editorial", font: "Archivo / Archivo Narrow", site: "fitosauna", colors: ["#27221A", "#FCF6EC", "#B98A63", "#D7AF96", "#736A61", "#161310"] },
  { name: "Michelangelus", category: "Editorial", font: "Michelangelus / Georgia", site: "michelangelus", colors: ["#5B74EB", "#FF9CEF", "#FF80EB", "#FDD9FF", "#EDEDE9", "#171717", "#B2FFD0"] },
  { name: "Pryzm", category: "Tech", font: "Poppins / Inter / Geist Mono", site: "pryzm", colors: ["#0A0A0A", "#171717", "#262626", "#FAFAFA", "#A1A1A1", "#E5E5E5", "#FE6E00", "#00A5EF"] },
  { name: "Napolitano", category: "Minimal", font: "Futurist / Grotesk / Grotesk Mono", site: "napolitano", colors: ["#000000", "#1F1F1F", "#4F4D4D", "#9F9C9C", "#D9D9D9", "#EEEEEE", "#FFFFFF", "#D2FFCF"] },
  { name: "A Call for Help", category: "Editorial", font: "TeX Gyre Heros Condensed / EMS Felix", site: "acallforhelp", colors: ["#471700", "#F5F0E3", "#F5F3F0", "#1F2A44", "#B8433A", "#E5484D", "#FFFFFF"] },
  { name: "Andreas Portfolio", category: "Minimal", font: "Geist Variable / TRJN DaVinci", site: "andreas", colors: ["#FFFFFF", "#F8F8F8", "#EFEFEF", "#CACACA", "#9B9B9B", "#646464", "#333333", "#000000"] },
  { name: "Oveay", category: "Minimal", font: "Inter / Suisse Intl", site: "oveay", colors: ["#000000", "#0A0A0A", "#FFFFFF"] },
  // Original styles. Each has its own page in src/specimens instead of borrowing one from a component.
  // The card shows a picture of that page (still), because loading a whole page per card makes scrolling stutter.
  { name: "Strata", category: "Editorial", font: "Besley / National Park", site: "strata", still: "/stills/style-strata.webp", colors: ["#EBC565", "#2B1712", "#C4502A", "#1C7485", "#2B1C33", "#C3DCD6", "#FFE3A0"] },
  { name: "Rasi", category: "Editorial", font: "Ysabeau", site: "rasi", still: "/stills/style-rasi.webp", colors: ["#0C2340", "#F6E7B0", "#FF8D6B", "#123055", "#7C9BBD", "#081A31"] },
  { name: "Kuning", category: "Editorial", font: "Libre Franklin", site: "kuning", still: "/stills/style-kuning.webp", colors: ["#FFD21F", "#121212", "#FFFFFF"] },
  { name: "Trayek", category: "Tech", font: "Hammersmith One / Overpass", site: "trayek", still: "/stills/style-trayek.webp", colors: ["#FFFFFF", "#16181D", "#D23522", "#1565D8", "#0B8049", "#B5179E", "#CFE7F7"] },
  { name: "Teleteks", category: "Tech", font: "Sixtyfour", site: "teleteks", still: "/stills/style-teleteks.webp", colors: ["#000000", "#0000FF", "#FFFF00", "#00FF00", "#00FFFF", "#FF0000", "#FF00FF", "#FFFFFF"] },
  { name: "Radas", category: "Tech", font: "B612", site: "radas", still: "/stills/style-radas.webp", colors: ["#C4D0C8", "#15201B", "#F2511B", "#0B2B1D", "#8FF3B2", "#EDF3EE"] },
  { name: "Tangga", category: "Minimal", font: "Josefin Sans", site: "tangga", still: "/stills/style-tangga.webp", colors: ["#8ED0EE", "#EF6F58", "#FFB8A0", "#BE3B4C", "#2F82C9", "#5B1631", "#FFF3EA"] },
  { name: "Mistar", category: "Minimal", font: "Zen Kaku Gothic New", site: "mistar", still: "/stills/style-mistar.webp", colors: ["#F1F3F3", "#26292C", "#D8342B", "#5E666C", "#C6CDD0", "#FFFFFF"] },
  { name: "Gunting", category: "Playful", font: "Londrina Solid / Andika", site: "gunting", still: "/stills/style-gunting.webp", colors: ["#D3C2FA", "#1D36C4", "#F0408A", "#FF7B1C", "#0F8F57", "#16113A", "#FBF7FF"] },
  { name: "Kristik", category: "Playful", font: "Averia Serif Libre", site: "kristik", still: "/stills/style-kristik.webp", colors: ["#3B1632", "#F9C6D3", "#F0729A", "#D2264F", "#8F1440", "#6DB36B", "#2F7F55", "#F2C14E"] },
];

type Style = typeof collection[number];
const filters = ["Semua", ...new Set(collection.map(item => item.category))];

function Specimen({ item, live }: { item: Style; live?: boolean }) {
  const still = live ? undefined : item.still;
  const {ref, visible} = useNearViewport();
  // Each preview is a whole page: load it once, then hide it off screen so its animations stop.
  const [loaded, setLoaded] = useState(false);
  if (visible && !loaded) setLoaded(true);
  const printRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = printRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / 1200);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} inert aria-hidden="true">
      <div ref={printRef} className="style-print" style={{ backgroundColor: item.colors[0] }}>
        {still && <img src={still} alt="" width={900} height={563} loading="lazy" decoding="async" className="size-full"/>}
        {!still && loaded && scale > 0 && <iframe
          src={"/styles?specimen=" + item.site}
          title={"Pratinjau web " + item.name}
          tabIndex={-1}
          style={{ transform: `scale(${scale})`, display: visible ? undefined : "none" }}
        />}
      </div>
      <div className="flex h-8 border-t border-black/10">
        {item.colors.map(hex => <span key={hex} style={{background: hex}} className="flex-1"/>)}
      </div>
    </div>
  );
}

function Detail({ item, close }: { item: Style; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [rgb, setRgb] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const values = item.colors.map(hex => rgb
    ? "rgb(" + hex.slice(1).match(/../g)?.map(pair => parseInt(pair, 16)).join(", ") + ")"
    : hex);
  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice(label + " disalin");
    } catch { setNotice("Gagal menyalin. Pilih kode warna secara manual."); }
  }
  return (
    <dialog className="style-detail" ref={ref} onCancel={close} aria-label={item.name}>
      <div className="flex items-center justify-between gap-2 p-4">
        <h2 className="text-xl font-bold">{item.name}</h2>
        <button className="vault-tool" aria-label="Tutup detail" onClick={close}><X size={19}/></button>
      </div>
      <Specimen item={item} live/>
      <div className="p-5">
        <h3 className="text-sm text-ink/65">Tipografi</h3>
        <p className="mt-1 text-lg font-semibold">{item.font}</p>
        <div className="mt-5 flex items-center justify-between border-t border-hairline py-3">
          <h3 className="font-bold">Palet warna</h3>
          <div className="flex gap-1">
            {["HEX","RGB"].map(format => <button key={format} className="vault-tool" aria-pressed={rgb === (format === "RGB")} onClick={() => { setRgb(format === "RGB"); setNotice(""); }}>{format}</button>)}
          </div>
        </div>
        {values.map((value, i) => (
          <button key={value} className="flex w-full items-center gap-3 rounded-lg py-1.5 hover:bg-ink/5" onClick={() => copy(value, value)}>
            <span className="size-8 rounded-lg border border-black/10" style={{background: item.colors[i]}}/>
            <code className="text-sm">{value}</code><Copy size={15} className="ml-auto mr-2"/>
          </button>
        ))}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button className="home-cta" onClick={() => copy(values.join(", "), "Palet")}>Salin palet <Copy size={16}/></button>
          <span className="text-sm" role="status">{notice}</span>
        </div>
      </div>
    </dialog>
  );
}

export default function Styles() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState<Style | null>(null);
  const resultsStart = useResultsStart(JSON.stringify([query, filter]));
  const results = collection.filter(item =>
    (filter === "Semua" || filter === item.category) &&
    [item.name,item.font,item.category,...item.colors].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <SiteShell>
      <main className="home-wrap styles-page">
        <section className="catalog-hero">
          <p className="home-kicker">Warna · Tipografi · Desain UI</p>
          <h1>Style <em>Library</em></h1>
          <p className="text-ink/70">Jelajahi gaya visual, cek tipografi, dan salin palet warna untuk proyekmu.</p>
        </section>
        <div ref={resultsStart} />
        <div className="catalog-toolbar style-toolbar sticky top-16 z-30 flex items-center gap-3 border-y border-hairline bg-paper py-3">
          <CatalogSearch value={query} change={setQuery} placeholder="Cari nama, font, atau HEX…"/>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filter gaya">
            {filters.map(label => <button key={label} className="vault-tool" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
          </div>
        </div>
        <div className="mt-5 mb-4 flex min-h-8 items-center justify-between text-sm text-ink/65">
          <p aria-live="polite"><strong className="text-ink">{results.length}</strong> gaya</p>
          {(query || filter !== "Semua") && (
            <button className="flex items-center gap-1 text-ink hover:underline" onClick={() => { setQuery(""); setFilter("Semua"); }}>Reset filter <X size={14}/></button>
          )}
        </div>
        {results.length ? (
          <ul className="catalog-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(item => (
              <li key={item.name} className="min-w-0">
                <button className="style-card" onClick={() => setSelected(item)}>
                  <Specimen item={item}/>
                  <div className="flex items-center justify-between gap-2 p-5">
                    <div className="min-w-0">
                      <h2 className="truncate text-xl font-bold tracking-tight">{item.name}</h2>
                      <p className="mt-1 text-sm text-ink/65">{item.category} · {item.colors.length} warna</p>
                    </div>
                    <ArrowUpRight size={21}/>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-12 text-center">
            <p>Belum ada gaya yang cocok.</p>
            <button className="mt-4 underline" onClick={() => {setFilter("Semua"); setQuery("");}}>Reset pencarian</button>
          </div>
        )}
        {selected && <Detail item={selected} close={() => setSelected(null)}/>}
      </main>
    </SiteShell>
  );
}
