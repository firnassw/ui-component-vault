// Fonts the components name, limited to those on Google Fonts. Browsers fetch a
// font file only once a visible preview uses it. Mundial, Saans, Nudge, FK Grotesk,
// Overused Grotesk and RoveOrbitGallant are not on Google Fonts, so those previews
// keep their fallback.
const families = [
  "Anek+Latin:wdth,wght@75..125,400..800",
  "Atkinson+Hyperlegible+Next:wght@400..800",
  "Bricolage+Grotesque:wght@200..800",
  "Caveat:wght@400..700",
  "Cormorant+Garamond:ital,wght@0,300..700;1,300..700",
  "Fragment+Mono:ital@0;1",
  "Geist:wght@100..900",
  "Geist+Mono:wght@100..900",
  "Hedvig+Letters+Serif",
  "IBM+Plex+Mono:wght@400;500;600;700",
  "IBM+Plex+Sans:ital,wght@0,100..700;1,100..700",
  "Inter:ital,wght@0,100..900;1,100..900",
  "JetBrains+Mono:wght@100..800",
  "Outfit:wght@100..900",
  "Silkscreen:wght@400;700",
  "Sofia+Sans:wght@400..900",
  "Sofia+Sans+Extra+Condensed:wght@400..900",
  "Story+Script",
];

// Dela Gothic One is a Japanese font in 123 pieces. Asking for these letters only
// saves 110 KB of CSS on every visit.
const latin = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "é";

for (const query of [families.join("&family="), "Dela+Gothic+One&text=" + encodeURIComponent(latin)]) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=" + query + "&display=swap";
  document.head.append(link);
}

export {};
