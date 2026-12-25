import "./previewFonts";
import { useResultsStart } from "./usePageScroll";
import SiteShell from "./SiteShell";
import CatalogSearch from "./CatalogSearch";
import { useNearViewport } from "./useNearViewport";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ClipboardCopy,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { Dropdown, Inspector } from "./Inspector";
import { getSource } from "./source";
import PreviewBoundary from "./PreviewBoundary";
import { previews } from "./previews";
import registry from "../registry.json?catalog";

type RegistryEntry = {
  id: string;
  name: string;
  category: string;
  description: string;
  path: string;
  palette: string[];
  font: string;
  added: string;
  layout?: string;
  /** Lebar render di kartu katalog, dalam px. Navbar dan kartu kecil butuh lebar lebih sempit supaya tetap terbaca. */
  designWidth?: number;
  /** Gambar pengganti di kartu, untuk komponen yang terlalu berat dijalankan sambil menggulir. */
  still?: string;
  /** Lebar maksimum di halaman detail, dalam px. Kosongkan untuk komponen selebar layar. */
  detailWidth?: number;
  /** Props untuk komponen yang tidak punya nilai bawaan. */
  previewProps?: Record<string, unknown>;
};

const ENTRIES = registry as RegistryEntry[];

const collectionOf = (entry: RegistryEntry) => entry.path.split("/")[1];
const COLLECTIONS = [...new Set(ENTRIES.map(collectionOf))];

const ACCENT = "#D9F24F";

function indexOf(entry: RegistryEntry) {
  return String(ENTRIES.indexOf(entry) + 1).padStart(2, "0");
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function PaletteSwatches({
  palette,
  onCopied,
}: {
  palette: string[];
  onCopied: (text: string) => void;
}) {
  return (
    <div className="relative z-20 flex shrink-0 items-center gap-1" aria-label="Palet warna">
      {palette.map((hex) => (
        <button
          key={hex}
          type="button"
          title={`Salin ${hex}`}
          aria-label={`Salin warna ${hex}`}
          className="h-6 w-6 rounded-full border border-black/10 transition hover:scale-110"
          style={{ backgroundColor: hex }}
          onClick={async (e) => {
            e.stopPropagation();
            if (await copyText(hex)) onCopied(hex);
          }}
        />
      ))}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="home-kicker">
      {children}
    </p>
  );
}

const PREVIEW_DESIGN_WIDTH = 1280;
/** Jarak aman di dalam bingkai: konten tidak pernah menyentuh tepi bingkai. */
const FRAME_PAD = 12;

/**
 * Bingkai preview kartu grid yang scale-to-fit dua dimensi: komponen
 * dirender pada lebar desainnya lalu diperkecil dengan transform agar
 * muat di bingkai 4:3 yang tingginya SERAGAM di semua kartu —
 * skala = min(lebar tersedia / lebar desain, tinggi tersedia / tinggi
 * konten) — dan konten dipusatkan di dalam bingkai dengan inset
 * FRAME_PAD, jadi tidak ada teks yang terpotong di tepi bingkai.
 * Offset dijepit >= FRAME_PAD agar konten tidak pernah bergeser ke
 * luar bingkai. Preview kartu tetap non-interaktif
 * (pointer-events-none); preview full-screen di detail tidak memakai
 * bingkai ini.
 */
function ScaledPreview({
  children,
  designWidth = PREVIEW_DESIGN_WIDTH,
}: {
  children: React.ReactNode;
  designWidth?: number;
}) {
  const { ref: frameRef, visible } = useNearViewport();
  const contentRef = useRef<HTMLDivElement>(null);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!visible || !frame || !content) return;
    const update = () => {
      setFrameSize({ width: frame.clientWidth, height: frame.clientHeight });
      setContentHeight(content.offsetHeight);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    observer.observe(content);
    return () => observer.disconnect();
  }, [visible, frameRef]);

  const availW = Math.max(0, frameSize.width - FRAME_PAD * 2);
  const availH = Math.max(0, frameSize.height - FRAME_PAD * 2);
  const scale =
    availW > 0 && availH > 0 && contentHeight > 0
      ? Math.min(availW / designWidth, availH / contentHeight)
      : 0;
  const offsetX =
    FRAME_PAD + Math.max(0, (availW - designWidth * scale) / 2);
  const offsetY =
    FRAME_PAD + Math.max(0, (availH - contentHeight * scale) / 2);

  return (
    <div
      ref={frameRef}
      className="vault-frame vault-dots relative aspect-[4/3] w-full overflow-hidden"
    >
      {visible && !scale && <div className="vault-loading absolute inset-0" />}
      <div
        ref={contentRef}
        className="pointer-events-none absolute top-0 left-0 select-none"
        style={{
          width: designWidth,
          transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {visible && <Suspense fallback={null}>{children}</Suspense>}
      </div>
    </div>
  );
}

const componentInUrl = () => new URLSearchParams(location.search).get("komponen");
const detailUrl = (id: string) => "/library?komponen=" + encodeURIComponent(id);

function Catalog() {
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selectedId, setSelectedId] = useState(componentInUrl);
  const [copied, setCopied] = useState<string | null>(null);

  const [order, setOrder] = useState("Terbaru");
  const resultsStart = useResultsStart(JSON.stringify([query, category, order, view]));
  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(ENTRIES.map((e) => e.category))).sort()],
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of ENTRIES) counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter((entry) => {
      if (category !== "Semua" && entry.category !== category) return false;
      if (!q) return true;
      return [entry.name, entry.description, entry.category, entry.path]
        .join(" ")
        .toLowerCase()
        .includes(q);
    }).sort((a, b) => {
      if (order === "A–Z") return a.name.localeCompare(b.name);
      if (order === "Terlama") return a.added.localeCompare(b.added);
      // Collections added on the same day: the later one leads, each keeping its own section order.
      return b.added.localeCompare(a.added)
        || COLLECTIONS.indexOf(collectionOf(b)) - COLLECTIONS.indexOf(collectionOf(a));
    });
  }, [query, category, order]);

  const isFiltering = query.trim() !== "" || category !== "Semua";
  const selected = ENTRIES.find((e) => e.id === selectedId) ?? null;
  // The browser's Forward button can reopen a component the current filter hides.
  const siblings = selected && !filtered.includes(selected) ? ENTRIES : filtered;

  useEffect(() => {
    const sync = () => setSelectedId(componentInUrl());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openDetail = (id: string) => {
    history.pushState({ detail: true }, "", detailUrl(id));
    setSelectedId(id);
  };

  const moveDetail = (id: string) => {
    history.replaceState(history.state, "", detailUrl(id));
    setSelectedId(id);
  };

  // Clear the URL before going back: a link clicked inside the preview adds its own
  // history entry, and then back() only rewinds the preview. A shared link has no
  // catalog entry behind it, so it must not go back at all.
  const closeDetail = () => {
    const openedFromCatalog = history.state?.detail;
    setSelectedId(null);
    history.replaceState(null, "", "/library");
    if (openedFromCatalog) history.back();
  };

  const flashCopied = (label: string) => {
    setCopied(label);
    window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
  };

  const copy = async (content: string | Promise<string>, label: string) => {
    try {
      if (await copyText(await content)) {
        flashCopied(label + " disalin");
        return;
      }
    } catch {
      // A source module can fail to load while offline.
    }
    flashCopied("Gagal menyalin. Coba lagi.");
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("Semua");
  };

  return (
    <SiteShell>
      {/* Hero */}
      <section className="home-wrap catalog-hero">
        <Label>React · TypeScript · Tailwind CSS</Label>
        <h1 className="mt-5 font-display text-[clamp(2rem,9vw,7.5rem)] leading-[0.9] font-black tracking-tight uppercase">
          UI Component
          <br />
          <span className="font-serif-accent font-normal normal-case italic">
            Vault
          </span>
        </h1>
        <p className="mt-6 max-w-[60ch] leading-relaxed text-ink/70">
          Koleksi komponen React + TypeScript + Tailwind CSS hasil bedah
          desain. Pilih kartu untuk melihat preview, spesifikasi, dan menyalin
          kodenya.
        </p>
      </section>

      <div ref={resultsStart} />
      {/* Toolbar */}
      <div
        id="katalog"
        className="catalog-toolbar sticky top-16 z-30 border-y border-hairline bg-paper"
      >
        <div className="home-wrap grid vault-controls gap-2 py-3 sm:gap-3">
          <CatalogSearch value={query} change={setQuery} placeholder="Cari komponen…"/>
          <Dropdown label="Filter kategori" value={category} onChange={setCategory}
            options={categories.map(cat => ({
              value: cat, text: cat === "Semua" ? "Semua kategori" : cat,
              count: cat === "Semua" ? ENTRIES.length : categoryCounts.get(cat),
            }))}/>
          <Dropdown label="Urutkan" value={order} onChange={setOrder}
            options={["Terbaru", "Terlama", "A–Z"].map(value => ({ value, text: value }))}/>
          <div
            className="flex h-11 overflow-hidden rounded-xl border border-hairline"
            role="group"
            aria-label="Tampilan UI Component"
          >
            <button
              type="button"
              aria-pressed={view === "grid"}
              aria-label="Tampilan grid"
              onClick={() => setView("grid")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium transition ${
                view === "grid" ? "bg-ink text-paper" : "bg-white text-ink/70 hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" /> <span className="hidden lg:inline">Grid</span>
            </button>
            <button
              type="button"
              aria-pressed={view === "index"}
              aria-label="Tampilan daftar"
              onClick={() => setView("index")}
              className={`flex items-center gap-1.5 border-l border-hairline px-3.5 py-1.5 text-[13px] font-medium transition ${
                view === "index" ? "bg-ink text-paper" : "bg-white text-ink/70 hover:text-ink"
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" /> <span className="hidden lg:inline">Daftar</span>
            </button>
          </div>
        </div>
      </div>

      <main className="home-wrap py-5">
        <div className="flex min-h-8 items-center justify-between gap-3 text-sm text-ink/65">
          <p aria-live="polite">
            <strong className="text-ink">{filtered.length}</strong> {isFiltering && <>dari {ENTRIES.length} </>}komponen
          </p>
          {isFiltering ? (
            <button type="button" onClick={resetFilters} className="flex items-center gap-1 text-ink hover:underline">
              Reset filter <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-hairline bg-white px-6 py-16 text-center">
            <LayoutGrid className="mx-auto h-8 w-8 text-ink/20" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
              Belum ada komponen yang cocok
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
              {ENTRIES.length === 0
                ? "Registry masih kosong. Tambah komponen pertama dengan mengikuti cara di README.md."
                : "Coba kata kunci lain atau pilih kategori “Semua”."}
            </p>
            {ENTRIES.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full px-5 py-2.5 text-sm font-bold text-ink"
                style={{ backgroundColor: ACCENT }}
              >
                Reset pencarian
              </button>
            )}
          </div>
        ) : view === "grid" ? (
          /* Grid view */
          <ul className="catalog-grid mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => {
              const Preview = previews[entry.path];
              return (
                <li key={entry.id} className="vault-card group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition hover:border-ink/40 hover:shadow-md focus-within:border-ink">
                    <div inert className="vault-sample preview-contain relative w-full overflow-hidden border-b border-hairline">
                      <PreviewBoundary>
                        <ScaledPreview designWidth={entry.designWidth}>
                          {entry.still
                            ? <img src={entry.still} alt={"Tampilan " + entry.name} className="w-full" />
                            : <Preview {...entry.previewProps} />}
                        </ScaledPreview>
                      </PreviewBoundary>
                      <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold opacity-0 transition duration-200 group-hover:opacity-100"
                        style={{ backgroundColor: ACCENT }}
                      >
                        Buka <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <button className="vault-quick absolute top-3 left-3 z-20 flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-2 text-xs font-bold shadow-sm"
                      aria-label={"Salin kode " + entry.name}
                      onClick={() => copy(getSource(entry.path), "Kode")}>
                      <ClipboardCopy size={14}/> Salin
                    </button>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink/65">
                        <span>{entry.category}</span>
                        <span>#{indexOf(entry)}</span>
                      </div>
                      <h2 className="mt-2 text-xl leading-tight font-bold tracking-tight [overflow-wrap:anywhere]">
                        <button
                          type="button"
                          onClick={() => openDetail(entry.id)}
                          className="text-left after:absolute after:inset-0 after:z-10 focus-visible:underline"
                        >
                          {entry.name}
                        </button>
                      </h2>
                      <p className="mt-2 line-clamp-1 text-sm leading-relaxed text-ink/70">
                        {entry.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                        <PaletteSwatches
                          palette={entry.palette}
                          onCopied={(hex) => flashCopied(`Warna ${hex} disalin`)}
                        />
                        <code
                          title={entry.path}
                          className="min-w-0 truncate font-mono text-[11px] text-ink/65"
                        >
                          {entry.path.split("/").pop()}
                        </code>
                      </div>
                    </div>
                </li>
              );
            })}
          </ul>
        ) : (
          /* Index view */
          <div className="mt-4 overflow-x-auto rounded-xl border border-hairline bg-white">
            <table className="catalog-table w-full text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="py-3 pr-4 pl-5 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">No.</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">Nama</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">Kategori</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">Path</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">Palet</th>
                  <th scope="col" className="py-3 pr-5 text-[11px] font-semibold tracking-[0.18em] text-ink/65 uppercase">Ditambahkan</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr
                    key={entry.id}
                    tabIndex={0}
                    onClick={() => openDetail(entry.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openDetail(entry.id);
                      }
                    }}
                    className="group cursor-pointer border-b border-hairline transition duration-200 last:border-b-0 hover:bg-[#EDECE7] focus:outline-2 focus:outline-ink"
                  >
                    <td className="py-4 pr-4 pl-5 font-mono text-xs tabular-nums">
                      {indexOf(entry)}
                    </td>
                    <td className="py-4 pr-4 font-display text-base font-bold tracking-tight">
                      <span className="group-hover:underline group-hover:decoration-[#D9F24F] group-hover:decoration-4 group-hover:underline-offset-4">
                        {entry.name}
                      </span>
                      <span className="mt-1 block text-xs font-medium tracking-normal text-ink/60 sm:hidden">{entry.category}</span>
                    </td>
                    <td className="py-4 pr-4 text-sm text-ink/70">{entry.category}</td>
                    <td className="py-4 pr-4 font-mono text-xs text-ink/60">{entry.path}</td>
                    <td className="py-4 pr-4">
                      <span className="flex items-center gap-1">
                        {entry.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </td>
                    <td className="py-4 pr-5 font-mono text-xs tabular-nums text-ink/60">
                      {entry.added}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {!selected && copied && (
        <p role="status" className="vault-notice">
          {copied}
        </p>
      )}

      {selected && (
        <Inspector entry={selected}
          position={siblings.indexOf(selected)} total={siblings.length}
          move={index => moveDetail(siblings[index].id)}
          close={closeDetail} copy={copy} notice={copied}/>
      )}
    </SiteShell>
  );
}

export default function App() {
  const id = new URLSearchParams(location.search).get("preview");
  if (!id || window.self === window.top) return <Catalog />;
  const entry = ENTRIES.find((e) => e.id === id);
  if (!entry) return <p>Komponen tidak ditemukan.</p>;
  const Preview = previews[entry.path];
  return (
    <PreviewBoundary>
      {entry.detailWidth ? (
        <div className="mx-auto w-full px-5 py-8" style={{ maxWidth: entry.detailWidth }}>
          <Preview {...entry.previewProps} />
        </div>
      ) : <Preview {...entry.previewProps} />}
    </PreviewBoundary>
  );
}
