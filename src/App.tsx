import { useEffect, useMemo, useRef, useState } from "react";
import {
  Moon, Sun,
  ArrowUpRight,
  Check,
  ClipboardCopy,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { Dropdown, Inspector } from "./Inspector";
import { getSource } from "./source";
import registry from "../registry.json";
import HeroSimple from "../components/hero/hero-simple";
import NavbarSimple from "../components/navbar/navbar-simple";
import EcommerceCatalog from "../components/catalog/ecommerce-catalog";
import EcommerceNavbar from "../components/catalog/ecommerce-navbar";
import EcommerceHero from "../components/catalog/ecommerce-hero";
import EcommerceFilterSidebar from "../components/catalog/ecommerce-filter-sidebar";
import EcommerceProductCard from "../components/catalog/ecommerce-product-card";
import EcommerceSortToolbar from "../components/catalog/ecommerce-sort-toolbar";
import PortfolioNavbar from "../components/portfolio/portfolio-navbar";
import PortfolioHero from "../components/portfolio/portfolio-hero";
import PortfolioIntro from "../components/portfolio/portfolio-intro";
import PortfolioFeatured from "../components/portfolio/portfolio-featured";
import PortfolioWorkGrid from "../components/portfolio/portfolio-work-grid";
import PortfolioProjectDetail from "../components/portfolio/portfolio-project-detail";
import PortfolioProcess from "../components/portfolio/portfolio-process";
import PortfolioOutro from "../components/portfolio/portfolio-outro";
import PortfolioFooter from "../components/portfolio/portfolio-footer";
import PortfolioContactForm from "../components/portfolio/portfolio-contact-form";
import PortfolioAbout from "../components/portfolio/portfolio-about";
import PortfolioSelectedWork from "../components/portfolio/portfolio-selected-work";
import PortfolioServicesProcess from "../components/portfolio/portfolio-services-process";
import SjsPrimeCuts from "../components/portfolio/sjs-prime-cuts";
import SjsDeepDives from "../components/portfolio/sjs-deep-dives";
import AgatsHero from "../components/agats/agats-hero";
import AgatsServicesAccordion from "../components/agats/agats-services-accordion";
import AgatsFeaturedWork from "../components/agats/agats-featured-work";
import MaguguProductCard from "../components/magugu/magugu-product-card";
import MaguguEditorialMosaic from "../components/magugu/magugu-editorial-mosaic";
import MaguguCampaignBanner from "../components/magugu/magugu-campaign-banner";
import SixGStudioNavbar from "../components/6g-studio/6g-studio-navbar";
import SixGStudioHero from "../components/6g-studio/6g-studio-hero";
import SixGStudioWorksList from "../components/6g-studio/6g-studio-works-list";
import SixGStudioClients from "../components/6g-studio/6g-studio-clients";
import SixGStudioAbout from "../components/6g-studio/6g-studio-about";
import SixGStudioFooter from "../components/6g-studio/6g-studio-footer";
import SixGStudioLightbox from "../components/6g-studio/6g-studio-lightbox";
import OrangePandaNavbar from "../components/orangepanda/orangepanda-navbar";
import OrangePandaHero from "../components/orangepanda/orangepanda-hero";
import OrangePandaClients from "../components/orangepanda/orangepanda-clients";
import OrangePandaCollections from "../components/orangepanda/orangepanda-collections";
import OrangePandaProjects from "../components/orangepanda/orangepanda-projects";
import OrangePandaAbout from "../components/orangepanda/orangepanda-about";
import OrangePandaFormats from "../components/orangepanda/orangepanda-formats";
import OrangePandaVenues from "../components/orangepanda/orangepanda-venues";
import OrangePandaCta from "../components/orangepanda/orangepanda-cta";
import OrangePandaFooter from "../components/orangepanda/orangepanda-footer";
import MentalEdgeHero from "../components/mentaledge/mentaledge-hero";
import MentalEdgeNavbar from "../components/mentaledge/mentaledge-navbar";

import FineActsIntroLoader from "../components/fineacts/fineacts-intro-loader";

import FineActsNavbar from "../components/fineacts/fineacts-navbar";

import FineActsHero from "../components/fineacts/fineacts-hero";

import FineActsWork from "../components/fineacts/fineacts-work";

import FineActsServices from "../components/fineacts/fineacts-services";

import FineActsStats from "../components/fineacts/fineacts-stats";

import FineActsJournal from "../components/fineacts/fineacts-journal";

import FineActsPartners from "../components/fineacts/fineacts-partners";

import FineActsSpinWheels from "../components/fineacts/fineacts-spin-wheels";

import FineActsNewsletter from "../components/fineacts/fineacts-newsletter";

import FineActsFooter from "../components/fineacts/fineacts-footer";

import EthiackNavbar from "../components/ethiack/ethiack-navbar";

import EthiackHero from "../components/ethiack/ethiack-hero";

import EthiackLogoStrip from "../components/ethiack/ethiack-logo-strip";

import EthiackIntroNewsletter from "../components/ethiack/ethiack-intro-newsletter";

import EthiackIssue from "../components/ethiack/ethiack-issue";

import EthiackSolution from "../components/ethiack/ethiack-solution";

import EthiackHackian from "../components/ethiack/ethiack-hackian";

import EthiackStats from "../components/ethiack/ethiack-stats";

import EthiackSeePanel from "../components/ethiack/ethiack-see-panel";

import EthiackTestPanel from "../components/ethiack/ethiack-test-panel";

import EthiackActPanel from "../components/ethiack/ethiack-act-panel";

import EthiackPlatform from "../components/ethiack/ethiack-platform";

import EthiackUseCases from "../components/ethiack/ethiack-use-cases";

import EthiackImpact from "../components/ethiack/ethiack-impact";

import EthiackCta from "../components/ethiack/ethiack-cta";

import EthiackFooter from "../components/ethiack/ethiack-footer";

import ContentarchLoader from "../components/content-architecture/contentarch-loader";
import ContentarchNavbar from "../components/content-architecture/contentarch-navbar";
import ContentarchHero from "../components/content-architecture/contentarch-hero";
import ContentarchCost from "../components/content-architecture/contentarch-cost";
import ContentarchFeatures from "../components/content-architecture/contentarch-features";
import ContentarchRepo from "../components/content-architecture/contentarch-repo";
import ContentarchShowcase from "../components/content-architecture/contentarch-showcase";
import ContentarchTestimonials from "../components/content-architecture/contentarch-testimonials";
import ContentarchPricing from "../components/content-architecture/contentarch-pricing";
import ContentarchFaq from "../components/content-architecture/contentarch-faq";
import ContentarchCta from "../components/content-architecture/contentarch-cta";
import ContentarchFooter from "../components/content-architecture/contentarch-footer";

import BooleansequenceLoader from "../components/booleansequence/booleansequence-loader";
import BooleansequenceNavbar from "../components/booleansequence/booleansequence-navbar";
import BooleansequenceHero from "../components/booleansequence/booleansequence-hero";
import BooleansequenceConcept from "../components/booleansequence/booleansequence-concept";
import BooleansequenceSociety from "../components/booleansequence/booleansequence-society";
import BooleansequenceVerbs from "../components/booleansequence/booleansequence-verbs";
import BooleansequenceAlphabets from "../components/booleansequence/booleansequence-alphabets";
import BooleansequencePlayground from "../components/booleansequence/booleansequence-playground";
import BooleansequenceExhibition from "../components/booleansequence/booleansequence-exhibition";
import BooleansequenceFooter from "../components/booleansequence/booleansequence-footer";

type RegistryEntry = {
  id: string;
  name: string;
  category: string;
  description: string;
  path: string;
  palette: string[];
  font: string;
  added: string;
  aiPrompt?: string;
};

const ENTRIES = (registry as RegistryEntry[]).map((entry) => ({
  ...entry,
  category: entry.category.charAt(0).toUpperCase() + entry.category.slice(1),
}));

const PREVIEW: Record<string, React.ComponentType> = {
  "hero-simple": HeroSimple,
  "navbar-simple": NavbarSimple,
  "ecommerce-catalog": EcommerceCatalog,
  "ecommerce-navbar": EcommerceNavbar,
  "ecommerce-hero": EcommerceHero,
  "ecommerce-filter-sidebar": EcommerceFilterSidebar,
  "ecommerce-product-card": () => (
    <EcommerceProductCard
      name="Daily Body Cream"
      format="Cream"
      scent="Fragrance-free"
      size="200 ml"
      price={28}
      inStock
    />
  ),
  "ecommerce-sort-toolbar": EcommerceSortToolbar,
  "portfolio-navbar": PortfolioNavbar,
  "portfolio-hero": PortfolioHero,
  "portfolio-intro": PortfolioIntro,
  "portfolio-featured": PortfolioFeatured,
  "portfolio-work-grid": PortfolioWorkGrid,
  "portfolio-project-detail": PortfolioProjectDetail,
  "portfolio-process": PortfolioProcess,
  "portfolio-outro": PortfolioOutro,
  "portfolio-footer": PortfolioFooter,
  "portfolio-contact-form": PortfolioContactForm,
  "portfolio-about": PortfolioAbout,
  "portfolio-selected-work": PortfolioSelectedWork,
  "portfolio-services-process": PortfolioServicesProcess,
  "sjs-prime-cuts": SjsPrimeCuts,
  "sjs-deep-dives": SjsDeepDives,
  "agats-hero": AgatsHero,
  "agats-services-accordion": AgatsServicesAccordion,
  "agats-featured-work": AgatsFeaturedWork,
  "magugu-product-card": MaguguProductCard,
  "magugu-editorial-mosaic": MaguguEditorialMosaic,
  "magugu-campaign-banner": MaguguCampaignBanner,
  "6g-studio-navbar": SixGStudioNavbar,
  "6g-studio-hero": SixGStudioHero,
  "6g-studio-works-list": SixGStudioWorksList,
  "6g-studio-clients": SixGStudioClients,
  "6g-studio-about": SixGStudioAbout,
  "6g-studio-footer": SixGStudioFooter,
  "6g-studio-lightbox": SixGStudioLightbox,
  "orangepanda-navbar": OrangePandaNavbar,
  "orangepanda-hero": OrangePandaHero,
  "orangepanda-clients": OrangePandaClients,
  "orangepanda-collections": OrangePandaCollections,
  "orangepanda-projects": OrangePandaProjects,
  "orangepanda-about": OrangePandaAbout,
  "orangepanda-formats": OrangePandaFormats,
  "orangepanda-venues": OrangePandaVenues,
  "orangepanda-cta": OrangePandaCta,
  "orangepanda-footer": OrangePandaFooter,
  "mentaledge-hero": MentalEdgeHero,
  "mentaledge-navbar": MentalEdgeNavbar,
  "ethiack-footer": EthiackFooter,
  "ethiack-cta": EthiackCta,
  "ethiack-impact": EthiackImpact,
  "ethiack-use-cases": EthiackUseCases,
  "ethiack-platform": EthiackPlatform,
  "ethiack-act-panel": EthiackActPanel,
  "ethiack-test-panel": EthiackTestPanel,
  "ethiack-see-panel": EthiackSeePanel,
  "ethiack-stats": EthiackStats,
  "ethiack-hackian": EthiackHackian,
  "ethiack-solution": EthiackSolution,
  "ethiack-issue": EthiackIssue,
  "ethiack-intro-newsletter": EthiackIntroNewsletter,
  "ethiack-logo-strip": EthiackLogoStrip,
  "ethiack-hero": EthiackHero,
  "ethiack-navbar": EthiackNavbar,
  "fineacts-footer": FineActsFooter,
  "fineacts-newsletter": FineActsNewsletter,
  "fineacts-spin-wheels": FineActsSpinWheels,
  "fineacts-partners": FineActsPartners,
  "fineacts-journal": FineActsJournal,
  "fineacts-stats": FineActsStats,
  "fineacts-services": FineActsServices,
  "fineacts-work": FineActsWork,
  "fineacts-hero": FineActsHero,
  "fineacts-navbar": FineActsNavbar,
  "fineacts-intro-loader": FineActsIntroLoader,
  "contentarch-loader": ContentarchLoader,
  "contentarch-navbar": ContentarchNavbar,
  "contentarch-hero": ContentarchHero,
  "contentarch-cost": ContentarchCost,
  "contentarch-features": ContentarchFeatures,
  "contentarch-repo": ContentarchRepo,
  "contentarch-showcase": ContentarchShowcase,
  "contentarch-testimonials": ContentarchTestimonials,
  "contentarch-pricing": ContentarchPricing,
  "contentarch-faq": ContentarchFaq,
  "contentarch-cta": ContentarchCta,
  "contentarch-footer": ContentarchFooter,
  "booleansequence-loader": BooleansequenceLoader,
  "booleansequence-navbar": BooleansequenceNavbar,
  "booleansequence-hero": BooleansequenceHero,
  "booleansequence-concept": BooleansequenceConcept,
  "booleansequence-society": BooleansequenceSociety,
  "booleansequence-verbs": BooleansequenceVerbs,
  "booleansequence-alphabets": BooleansequenceAlphabets,
  "booleansequence-playground": BooleansequencePlayground,
  "booleansequence-exhibition": BooleansequenceExhibition,
  "booleansequence-footer": BooleansequenceFooter,
};

const LAYOUT_BY_ID: Record<string, string> = {
  "hero-simple":
    "Satu kolom terpusat · max-w-3xl · headline → sub-headline → 2 CTA → baris bukti singkat",
  "navbar-simple":
    "Bar horizontal h-16 · logo kiri · tautan tengah · CTA kanan · menu mobile di bawah 768px",
  "ecommerce-catalog":
    "Header + hero → sidebar filter kiri · grid produk 2/3/4 kolom · toolbar sort di atas grid · filter mobile di balik tombol",
  "ecommerce-navbar":
    "Bar horizontal · logo kiri · nav pill tengah · tombol Bag kanan · menu mobile di bawah 768px",
  "ecommerce-hero":
    "Breadcrumb → judul raksasa · subjudul · kartu produk unggulan mengambang di kanan",
  "ecommerce-filter-sidebar":
    "Kartu putih sudut membulat · chips Format/Scent · bar harga bermeter · toggle In stock",
  "ecommerce-product-card":
    "Area gambar 4:3 · nama → atribut → harga + status stok · tombol + bundar",
  "ecommerce-sort-toolbar":
    "Bar horizontal · jumlah produk kiri · dropdown Sort by kanan",
  "portfolio-navbar":
    "Bar sticky h-16 · wordmark kiri · nav tengah · toggle tema kanan · menu mobile di bawah 768px",
  "portfolio-hero":
    "Hero full-viewport · kicker mono atas · nama raksasa dua baris biru · klaim + Scroll di bawah",
  "portfolio-intro":
    "Eyebrow About Me · paragraf display dua warna · tautan About Me",
  "portfolio-featured":
    "Judul Featured projects. · 3 kartu proyek besar, kartu pertama lebar ganda di desktop",
  "portfolio-work-grid":
    "Judul Latest projects. · daftar baris proyek: nama · chip stack · tahun + panah",
  "portfolio-project-detail":
    "Tautan kembali · judul besar · baris meta · deskripsi · 2 galeri · proyek berikutnya",
  "portfolio-process":
    "Judul The process. · 5 langkah bernomor dipisah garis hairline",
  "portfolio-outro":
    "Marquee Let's talk · tombol CTA lingkaran 194px Start a project",
  "portfolio-footer":
    "Footer gelap · email besar · Back to top · kolom Pages / Social / Legal",
  "portfolio-contact-form":
    "Dua kolom: info kontak kiri · form pembangun kalimat mailto kanan",
  "portfolio-about":
    "Judul About me. · chip tag · 2 paragraf · 5 kartu keyakinan bernomor",
  "portfolio-selected-work":
    "Judul Selected work. · daftar baris proyek gelap: nomor · judul besar · deskripsi · meta kanan + panah · pratinjau mengambang saat hover",
  "portfolio-services-process":
    "Label What I Do · grid layanan 3×2 bergaris atas · proses 6 langkah bernomor",
  "sjs-prime-cuts":
    "Label Prime Cuts · 4 filter tipe (baris tak cocok meredup) · tabel baris merah saat hover + pratinjau poster mengambang",
  "sjs-deep-dives":
    "Label Deep Dives · korsel horizontal 2 kartu + 1 Coming soon · panel hitam persegi dengan poster · panah melingkar",
  "agats-hero":
    "Hero hijau full-bleed · navbar + menu overlay · headline 3 baris dengan kata berputar · blob pink LET'S BOND · baris Watch the reel",
  "agats-services-accordion":
    "Label SERVICES · 3 baris akordion single-open · Plus berputar 45° · deskripsi + grid item 3 kolom",
  "agats-featured-work":
    "Label FEATURED WORK · 3 baris klien raksasa · baris terbuka: blok visual placeholder + deskripsi · pernyataan penutup berspiral",
  "magugu-product-card":
    "Kartu produk luxury · area gambar 3:4 carousel hover · dot persegi · nama serif + harga · Quick View saat hover",
  "magugu-editorial-mosaic":
    "Mosaik editorial 4 ubin warna penuh · grid 12 kolom tak beraturan 7/5/5/7 · judul serif + CTA bergaris bawah",
  "magugu-campaign-banner":
    "Banner kampanye merah full-width · judul serif raksasa · 2 CTA berdampingan · blok visual gelap dengan tombol Play",
  "6g-studio-navbar":
    "Bar atas fixed · wordmark + jam live Paris / Seoul · tautan + toggle suara · menu mobile",
  "6g-studio-hero":
    "Hero full-viewport hitam · blok visual placeholder · headline raksasa beraksen pink · bar bawah lokasi + Scroll",
  "6g-studio-works-list":
    "Daftar karya Eurostile raksasa · filter kategori · baris abu-abu menghitam saat hover · on-pink saat dipilih",
  "6g-studio-clients":
    "Label My clients include · strip logo wordmark tumpang tindih · daftar 44 nama klien",
  "6g-studio-about":
    "Judul About 6G Studio · bio dua kolom · 8 layanan bergaris hairline · bahasa",
  "6g-studio-footer":
    "Footer hitam · email raksasa hover pink · tombol WhatsApp · sosial · worlds-switch Paris / Seoul",
  "6g-studio-lightbox":
    "Modal detail proyek · kolom media bertint + kolom sisi · meta dt/dd · tombol kaca tutup dan prev/next",
  "orangepanda-navbar":
    "Bar atas · logo kiri · tautan tengah · tombol Contact + Menu · overlay menu fullscreen",
  "orangepanda-hero":
    "Full-viewport · headline raksasa → subcopy → CTA → kartu tilt → wordmark raksasa bawah",
  "orangepanda-clients":
    "Section hitam · heading tengah · peta Eropa + 15 marker kota · preview destinasi",
  "orangepanda-collections":
    "Heading + intro → kartu koleksi selang-seling · slot escape garis putus-putus",
  "orangepanda-projects":
    "Heading + intro → dua baris marquee drag horizontal kartu proyek",
  "orangepanda-about":
    "Heading dua baris · bio + media 1/1.5 dua kolom",
  "orangepanda-formats":
    "Section gelap · heading + intro → 5 tab format · visual shop counter",
  "orangepanda-venues":
    "Heading + counter 75 · filter tipe + dropdown negara · grid kartu 3 kolom · pagination",
  "orangepanda-cta":
    "Satu kolom tengah · judul 48px → dua baris kecil → tombol hitam + email",
  "orangepanda-footer":
    "Brand + 5 kolom tautan · bar bawah copyright dan credit",
  "mentaledge-hero":
    "Kartu indigo sticky · eyebrow berputar → judul raksasa 'matters.' → lead + badge 'Learn more'",
  "mentaledge-navbar":
    "Pill mengambang · logo serif + script kiri · tautan tengah · CTA script kanan · drawer midnight di mobile",
  "ethiack-footer":
    "Latar neon, kata pixel raksasa, badge ISO, ikon sosial vertikal.",
  "ethiack-cta":
    "Judul uppercase tengah, baris kedua gradien neon, tombol hijau.",
  "ethiack-impact":
    "Tab pelanggan kiri, kartu kasus tengah, dua statistik persen kanan.",
  "ethiack-use-cases":
    "Judul dua baris, grid enam kartu gelap yang ungu saat aktif.",
  "ethiack-platform":
    "Judul neon tengah, mockup laptop besar berisi dashboard gelap.",
  "ethiack-act-panel":
    "Panel hijau gelap membulat, kode ACT raksasa, tiga fitur berikon di bawah.",
  "ethiack-test-panel":
    "Panel ungu membulat, kode TEST raksasa, tiga fitur berikon di bawah.",
  "ethiack-see-panel":
    "Panel maroon membulat, kode SEE raksasa, tiga fitur berikon di bawah.",
  "ethiack-stats":
    "Judul kiri atas, bento lima kartu statistik asimetris tiga warna.",
  "ethiack-hackian":
    "Kata raksasa memenuhi lebar, kartu hijau, kepala robot pixel dari div.",
  "ethiack-solution":
    "Label mono kecil, pernyataan besar dengan kata neon, ruang kosong lega.",
  "ethiack-issue":
    "Bingkai tipis plus di sudut, frasa pixel raksasa berganti otomatis.",
  "ethiack-intro-newsletter":
    "Pernyataan besar kiri di latar mint, form email pill kanan.",
  "ethiack-logo-strip":
    "Baris wordmark placeholder berjalan marquee, berhenti saat hover.",
  "ethiack-hero":
    "Judul neon kiri, paragraf kanan, label merah tersebar, kartu TEST melayang.",
  "ethiack-navbar":
    "Tab file mono di atas, panel console kanan, pill nav mint melayang di tengah bawah.",
  "fineacts-footer":
    "Huruf raksasa miring bervariasi · dua kolom link · slogan",
  "fineacts-newsletter":
    "Biru muda · judul besar · blob kuning senyum · form underline",
  "fineacts-spin-wheels":
    "Kuning · dua roda tumpang tindih · tombol Spin hitam",
  "fineacts-partners":
    "Partners abu raksasa terpotong · grid logo berdivider tipis",
  "fineacts-journal":
    "JOURNAL raksasa terpotong · tab 01-03 · artikel dua kolom",
  "fineacts-stats":
    "Pink · daftar kategori klik · angka raksasa plus",
  "fineacts-services":
    "Kolom We sempit · tile media kecil · daftar frasa besar",
  "fineacts-work":
    "WORK raksasa kanan · daftar proyek · panel media berganti",
  "fineacts-hero":
    "Judul raksasa 3 baris · frasa script berputar · baris bawah scroll",
  "fineacts-navbar":
    "Bar hitam · link uppercase menyebar · hamburger mobile",
  "fineacts-intro-loader":
    "Loader hitam · huruf raksasa jatuh berurutan · tombol replay",
  "contentarch-loader":
    "Layar terbelah vertikal krem-charcoal, spiral teks mono, pill progress di tengah-atas.",
  "contentarch-navbar":
    "Pill gelap melayang di tengah plus strip marquee promo mono di bawahnya.",
  "contentarch-hero":
    "Split 50/50: teks krem kiri, spiral teks mono charcoal kanan; mobile tumpuk.",
  "contentarch-cost":
    "Headline besar, angka raksasa counter kiri, tabel struk mono DAY 01-05 kanan.",
  "contentarch-features":
    "Bg charcoal, daftar 10 item bernomor zig-zag, minimap bar kanan-atas.",
  "contentarch-repo":
    "Panel IDE: tab edisi, explorer kiri, editor tengah, minimap kanan, terminal bawah.",
  "contentarch-showcase":
    "Grid 2 kolom 6 kartu, thumbnail dither karakter mono, caption mono kapital.",
  "contentarch-testimonials":
    "Slider kartu charcoal besar, kartu berikut mengintip kanan, kontrol 01/03.",
  "contentarch-pricing":
    "Kartu tiket: harga raksasa charcoal kiri, ilustrasi ASCII krem kanan, perforasi dashed.",
  "contentarch-faq":
    "Bg charcoal 2 kolom: headline sticky kiri, accordion 8 pertanyaan kanan.",
  "contentarch-cta":
    "Tengah lapang: spiral kecil charcoal di krem, headline besar, satu tombol hitam.",
  "contentarch-footer":
    "Hairline atas, newsletter kiri, kolom Resources tengah, Legal kanan, bar mono bawah.",
  "booleansequence-loader":
    "Layar hitam, field biner redup, persen raksasa di tengah, tombol replay.",
  "booleansequence-navbar":
    "Bar hitam hairline, wordmark kiri, grup tombol mode tanda + pause kanan.",
  "booleansequence-hero":
    "Field tanda +/− merah, label mono kiri-atas, headline raksasa, blok mono kanan-bawah.",
  "booleansequence-concept":
    "Headline merah 3 baris ber-chip, dua kolom teks merah di separuh kanan.",
  "booleansequence-society":
    "Panel hitam kiri 42%, field tanda kanan, slider altitude mengubah zoom.",
  "booleansequence-verbs":
    "Daftar 4 kata kerja bernomor kiri, headline merah + panel field kanan.",
  "booleansequence-alphabets":
    "Headline raksasa + simbol, strip 3 kartu monitor geser prev/next.",
  "booleansequence-playground":
    "Bg pink pucat teks biru, panel field live kiri, form mono + 3 slider kanan.",
  "booleansequence-exhibition":
    "Headline raksasa, panel 3 monitor, statement, grid metadata, galeri 3 panel.",
  "booleansequence-footer":
    "Marquee raksasa berjalan, statement kiri, tabel mono + tombol biru kanan.",
};

const ACCENT = "#D9F24F";

/**
 * Instruksi siap tempel untuk AI lain (v0 / ChatGPT / Claude / Cursor):
 * kirim teks ini bersama link vault, dan AI bisa membaca katalog
 * komponen di /registry.json lalu memakai komponen yang cocok.
 */
const AI_INSTRUCTION =
  "Buka https://ui-component-vault.vercel.app/registry.json — itu katalog komponen React + TypeScript + Tailwind siap pakai. Pilih komponen yang paling cocok untuk tujuan web ini, ambil kodenya dari sourceUrl tiap entri (atau field source), lalu sesuaikan warna dan brand dengan proyek ini.";

/**
 * Komponen "kecil" (bukan halaman penuh): preview detail-nya dibungkus
 * wadah terpusat agar tidak meregang selebar dialog (~1880px) — kartu
 * produk dan sidebar memang dirancang untuk lebar sempit.
 * Hanya ecommerce-catalog yang dirender selebar layar penuh.
 */
const SMALL_DETAIL_IDS = new Set([
  "hero-simple",
  "navbar-simple",
  "ecommerce-navbar",
  "ecommerce-hero",
  "ecommerce-filter-sidebar",
  "ecommerce-product-card",
  "ecommerce-sort-toolbar",
  "portfolio-navbar",
  "portfolio-hero",
  "portfolio-intro",
  "portfolio-work-grid",
  "portfolio-project-detail",
  "portfolio-process",
  "portfolio-outro",
  "portfolio-footer",
  "portfolio-contact-form",
  "portfolio-about",
  "portfolio-selected-work",
  "portfolio-services-process",
  "agats-hero",
  "agats-services-accordion",
  "agats-featured-work",
  "magugu-product-card",
  "6g-studio-navbar",
  "6g-studio-footer",
]);

/** Lebar wadah preview detail per komponen kecil (default max-w-5xl). */
const DETAIL_PREVIEW_WIDTH: Record<string, string> = {
  "ecommerce-product-card": "max-w-md",
  "ecommerce-filter-sidebar": "max-w-md",
  "magugu-product-card": "max-w-md",
};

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
    <p className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
      {children}
    </p>
  );
}

const PREVIEW_DESIGN_WIDTH = 1280;
/** Jarak aman di dalam bingkai: konten tidak pernah menyentuh tepi bingkai. */
const FRAME_PAD = 12;

/**
 * Lebar desain per komponen untuk preview grid. Dulu semua komponen
 * dirender pada lebar tetap 1280px, sehingga komponen pendek (navbar,
 * toolbar) mengecil jadi strip ~16px dengan teks ~5px dan huruf
 * pertama menempel di tepi bingkai (terlihat terpotong). Lebar desain
 * yang lebih kecil memberi skala lebih besar untuk komponen kecil:
 * bar horizontal di 768px, panel/kartu sempit di 480px, halaman
 * penuh tetap di 1280px.
 */
const DESIGN_WIDTH_BY_ID: Record<string, number> = {
  "hero-simple": 1024,
  "navbar-simple": 768,
  "ecommerce-catalog": 1280,
  "ecommerce-navbar": 768,
  "ecommerce-hero": 1024,
  "ecommerce-filter-sidebar": 480,
  "ecommerce-product-card": 480,
  "ecommerce-sort-toolbar": 480,
  "portfolio-navbar": 768,
  "portfolio-hero": 1024,
  "portfolio-intro": 1024,
  "portfolio-featured": 1280,
  "portfolio-work-grid": 1024,
  "portfolio-project-detail": 1024,
  "portfolio-process": 1024,
  "portfolio-outro": 1024,
  "portfolio-footer": 1024,
  "portfolio-contact-form": 1024,
  "portfolio-about": 1024,
  "portfolio-selected-work": 1280,
  "portfolio-services-process": 1280,
  "sjs-prime-cuts": 1280,
  "sjs-deep-dives": 1280,
  "agats-hero": 1024,
  "agats-services-accordion": 1024,
  "agats-featured-work": 1024,
  "magugu-product-card": 480,
  "magugu-editorial-mosaic": 1280,
  "magugu-campaign-banner": 1280,
  "6g-studio-navbar": 768,
  "6g-studio-hero": 1280,
  "6g-studio-works-list": 1280,
  "6g-studio-clients": 1024,
  "6g-studio-about": 1024,
  "6g-studio-footer": 1024,
  "6g-studio-lightbox": 1280,
  "orangepanda-navbar": 768,
  "orangepanda-hero": 1280,
  "orangepanda-clients": 1280,
  "orangepanda-collections": 1280,
  "orangepanda-projects": 1280,
  "orangepanda-about": 1280,
  "orangepanda-formats": 1280,
  "orangepanda-venues": 1280,
  "orangepanda-cta": 1024,
  "orangepanda-footer": 1280,
  "mentaledge-hero": 1280,
  "mentaledge-navbar": 768,
  "ethiack-footer": 1280,
  "ethiack-cta": 1280,
  "ethiack-impact": 1280,
  "ethiack-use-cases": 1280,
  "ethiack-platform": 1280,
  "ethiack-act-panel": 1280,
  "ethiack-test-panel": 1280,
  "ethiack-see-panel": 1280,
  "ethiack-stats": 1280,
  "ethiack-hackian": 1280,
  "ethiack-solution": 1280,
  "ethiack-issue": 1280,
  "ethiack-intro-newsletter": 1280,
  "ethiack-logo-strip": 1280,
  "ethiack-hero": 1280,
  "ethiack-navbar": 768,
  "fineacts-footer": 1280,
  "fineacts-newsletter": 1280,
  "fineacts-spin-wheels": 1280,
  "fineacts-partners": 1280,
  "fineacts-journal": 1280,
  "fineacts-stats": 1280,
  "fineacts-services": 1280,
  "fineacts-work": 1280,
  "fineacts-hero": 1280,
  "fineacts-navbar": 768,
  "fineacts-intro-loader": 1280,
  "contentarch-loader": 1280,
  "contentarch-navbar": 768,
  "contentarch-hero": 1280,
  "contentarch-cost": 1280,
  "contentarch-features": 1280,
  "contentarch-repo": 1280,
  "contentarch-showcase": 1280,
  "contentarch-testimonials": 1280,
  "contentarch-pricing": 1280,
  "contentarch-faq": 1280,
  "contentarch-cta": 1280,
  "contentarch-footer": 1280,
  "booleansequence-loader": 1280,
  "booleansequence-navbar": 768,
  "booleansequence-hero": 1280,
  "booleansequence-concept": 1280,
  "booleansequence-society": 1280,
  "booleansequence-verbs": 1280,
  "booleansequence-alphabets": 1280,
  "booleansequence-playground": 1280,
  "booleansequence-exhibition": 1280,
  "booleansequence-footer": 1280,
};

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
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "500px" });
    observer.observe(frameRef.current!);
    return () => observer.disconnect();
  }, []);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!frame || !content) return;
    const update = () => {
      setFrameSize({ width: frame.clientWidth, height: frame.clientHeight });
      setContentHeight(content.offsetHeight);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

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
      {!scale && <div className="vault-loading absolute inset-0" />}
      <div
        ref={contentRef}
        className="pointer-events-none absolute top-0 left-0 select-none"
        style={{
          width: designWidth,
          transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {visible && children}
      </div>
    </div>
  );
}

function Catalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const search = useRef<HTMLInputElement>(null);
  const [order, setOrder] = useState("Terbaru");
  const [dark, setDark] = useState(() => localStorage.getItem("vault-theme") === "dark");
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!selectedId && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        search.current?.focus();
        search.current?.select();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [selectedId]);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(ENTRIES.map((e) => e.category))).sort()],
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of ENTRIES) counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
    return counts;
  }, []);

  const lastAdded = useMemo(
    () => ENTRIES.reduce((max, e) => (e.added > max ? e.added : max), ENTRIES[0]?.added ?? ""),
    [],
  );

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
      const difference = a.added.localeCompare(b.added);
      return order === "Terbaru" ? -difference : difference;
    });
  }, [query, category, order]);

  const isFiltering = query.trim() !== "" || category !== "Semua";
  const selected = ENTRIES.find((e) => e.id === selectedId) ?? null;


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
    <div data-theme={dark ? "dark" : "light"} className="vault min-h-screen bg-paper font-sans text-ink">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-paper">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
          <a
            href="#"
            className="flex items-center gap-2 font-display text-lg font-black tracking-tight"
          >
            <svg
              viewBox="0 0 256 256"
              className="h-7 w-7"
              role="img"
              aria-label="Logo UI Component Vault"
            >
              <rect x="40" y="32" width="96" height="192" fill="#111110" />
              <polygon
                points="136,32 216,78 216,178 136,224"
                fill="none"
                stroke="#111110"
                strokeWidth="16"
                strokeLinejoin="round"
              />
              <rect x="160" y="104" width="32" height="32" fill="#D9F24F" />
            </svg>
            VAULT<sup className="text-[10px] font-bold">®</sup>
          </a>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#katalog"
              className="text-[11px] font-semibold tracking-[0.18em] uppercase hover:underline"
            >
              Katalog
            </a>
            <a
              href="https://github.com/firnassw/ui-component-vault"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-semibold tracking-[0.18em] text-ink/60 uppercase hover:text-ink hover:underline"
            >
              GitHub ↗
            </a>
            <a href="#untuk-ai" className="text-xs font-bold uppercase tracking-widest hover:underline">
              Untuk AI
            </a>
          </nav>
          <div className="flex items-center gap-3">
          <button className="vault-tool" aria-label={dark ? "Mode terang" : "Mode gelap"}
            onClick={() => {
              setDark(!dark);
              localStorage.setItem("vault-theme", dark ? "light" : "dark");
            }}>
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <p className="font-mono text-xs font-medium tabular-nums">
            {String(ENTRIES.length).padStart(2, "0")} KOMPONEN
          </p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pt-12 pb-10 sm:pt-16 lg:px-10">
        <Label>Katalog Komponen — React · TypeScript · Tailwind</Label>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] font-black tracking-tight uppercase">
          UI Component
          <br />
          <span className="font-serif-accent font-normal normal-case italic">
            Vault
          </span>
        </h1>
        <p className="mt-6 max-w-[60ch] text-[15px] leading-relaxed text-ink/60">
          Koleksi komponen React + TypeScript + Tailwind CSS hasil bedah
          desain. Pilih kartu untuk melihat preview, spesifikasi, dan menyalin
          kodenya.
        </p>

        {/* Scoreboard */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-hairline pt-6 md:grid-cols-4">
          <div>
            <dd className="font-display text-4xl font-extrabold tabular-nums">
              {String(ENTRIES.length).padStart(2, "0")}
            </dd>
            <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
              Komponen
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold tabular-nums">
              {String(categories.length - 1).padStart(2, "0")}
            </dd>
            <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
              Kategori
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold tabular-nums">
              {lastAdded}
            </dd>
            <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
              Ditambahkan terakhir
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold tabular-nums">
              100%
            </dd>
            <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
              Self-contained
            </dt>
          </div>
        </dl>
      </section>

      {/* Toolbar */}
      <div
        id="katalog"
        className="sticky top-14 z-30 border-y border-hairline bg-paper"
      >
        <div className="mx-auto grid max-w-[1440px] vault-controls gap-2 px-4 py-3 sm:gap-3 lg:px-10">
          <label className="flex h-11 min-w-0 items-center gap-3 rounded-xl border border-hairline bg-white px-4 focus-within:border-ink sm:col-span-1">
            <span className="sr-only">Cari komponen</span>
            <Search className="h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
            <input
              ref={search}
              aria-keyshortcuts="Control+k Meta+k"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari komponen…"
              className="min-w-0 flex-1 bg-transparent text-base [&::-webkit-search-cancel-button]:hidden outline-none placeholder:text-ink/40"
            />
            {!query && <kbd className="hidden shrink-0 rounded border border-hairline px-2 py-1 text-xs text-ink/60 lg:block">Ctrl K</kbd>}
            {query && (
              <button
                type="button"
                aria-label="Bersihkan pencarian"
                onClick={() => setQuery("")}
                className="rounded-full p-1 hover:bg-ink/5"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </label>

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
            aria-label="Tampilan katalog"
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

      <main className="mx-auto max-w-[1440px] px-5 py-5 lg:px-10">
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
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => {
              const Preview = PREVIEW[entry.id];
              return (
                <li key={entry.id} className="vault-card group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition hover:border-ink/40 hover:shadow-md focus-within:border-ink">
                    <div inert className="vault-sample relative w-full overflow-hidden border-b border-hairline">
                      {Preview ? (
                        <ScaledPreview
                          designWidth={
                            DESIGN_WIDTH_BY_ID[entry.id] ??
                            PREVIEW_DESIGN_WIDTH
                          }
                        >
                          <Preview />
                        </ScaledPreview>
                      ) : (
                        <div className="flex h-40 items-center justify-center text-sm text-ink/40">
                          Preview belum terdaftar
                        </div>
                      )}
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
                          onClick={() => setSelectedId(entry.id)}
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
                          className="min-w-0 truncate font-mono text-[11px] text-ink/50"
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
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="py-3 pr-4 pl-5 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">No.</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">Nama</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">Kategori</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">Path</th>
                  <th scope="col" className="py-3 pr-4 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">Palet</th>
                  <th scope="col" className="py-3 pr-5 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">Ditambahkan</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr
                    key={entry.id}
                    tabIndex={0}
                    onClick={() => setSelectedId(entry.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(entry.id);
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

      {/* Footer */}
      <footer id="untuk-ai" className="border-t border-hairline">
        <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10">
          {/* Untuk AI */}
          <div className="flex flex-col gap-4 border border-hairline bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                Untuk AI
              </p>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink/60">
                Membangun web dengan AI (v0 / ChatGPT / Claude / Cursor)?
                Kirim link vault ini ke AI-mu — ia bisa membaca katalog di{" "}
                <a
                  href="/llms.txt"
                  className="font-mono text-[13px] text-ink underline underline-offset-2 hover:decoration-[#D9F24F] hover:decoration-2"
                >
                  /llms.txt
                </a>{" "}
                atau{" "}
                <a
                  href="/registry.json"
                  className="font-mono text-[13px] text-ink underline underline-offset-2 hover:decoration-[#D9F24F] hover:decoration-2"
                >
                  /registry.json
                </a>{" "}
                dan memakai komponen yang cocok.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={async () => {
                  if (await copyText(AI_INSTRUCTION))
                    flashCopied("Instruksi untuk AI disalin");
                }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-ink"
                style={{ backgroundColor: ACCENT }}
              >
                <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                Salin instruksi untuk AI
              </button>
              {copied === "Instruksi untuk AI disalin" && (
                <span className="inline-flex items-center gap-1.5 text-sm text-ink/70">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {copied}
                </span>
              )}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">
              UI Component Vault — Hasil Bedah Desain
            </p>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
              React + TypeScript + Tailwind
            </p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/50">
            Tambah komponen: tambah file di{" "}
            <code className="font-mono text-ink">components/&lt;kategori&gt;/</code>{" "}
            + satu entri di <code className="font-mono text-ink">registry.json</code> —
            lihat README.md untuk langkah lengkapnya.
          </p>
        </div>
      </footer>

      {!selected && copied && copied !== "Instruksi untuk AI disalin" && (
        <p role="status" className="vault-notice">
          {copied}
        </p>
      )}

      {selected && (
        <Inspector entry={selected} layout={LAYOUT_BY_ID[selected.id]}
          position={filtered.indexOf(selected)} total={filtered.length}
          move={index => setSelectedId(filtered[index].id)}
          close={() => setSelectedId(null)} copy={copy} notice={copied}/>
      )}
    </div>
  );
}

export default function App() {
  const id = new URLSearchParams(location.search).get("preview");
  if (!id || window.self === window.top) return <Catalog />;
  const Preview = PREVIEW[id];
  if (!Object.hasOwn(PREVIEW, id)) return <p>Komponen tidak ditemukan.</p>;
  return SMALL_DETAIL_IDS.has(id) ? (
    <div className={"mx-auto w-full px-5 py-8 " + (DETAIL_PREVIEW_WIDTH[id] ?? "max-w-5xl")}>
      <Preview />
    </div>
  ) : <Preview />;
}
