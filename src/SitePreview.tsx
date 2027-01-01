import { lazy, type ComponentType } from "react";
import PreviewBoundary from "./PreviewBoundary";
import { previews } from "./previews";

const examples: Record<string, string[]> = {
  agats: ["components/agats/agats-hero.tsx"],
  mentaledge: ["components/mentaledge/mentaledge-hero.tsx"],
  booleansequence: ["components/booleansequence/booleansequence-navbar.tsx", "components/booleansequence/booleansequence-hero.tsx"],
  portfolio: ["components/portfolio/portfolio-navbar.tsx", "components/portfolio/portfolio-hero.tsx"],
  fineacts: ["components/fineacts/fineacts-navbar.tsx", "components/fineacts/fineacts-hero.tsx"],
  ethiack: ["components/ethiack/ethiack-hero.tsx"],
  orangepanda: ["components/orangepanda/orangepanda-navbar.tsx", "components/orangepanda/orangepanda-hero.tsx"],
  "6g-studio": ["components/6g-studio/6g-studio-hero.tsx"],
  ecommerce: ["components/catalog/ecommerce-catalog.tsx"],
  dwell: ["components/dwell/dwell-navbar.tsx", "components/dwell/dwell-hero.tsx"],
  koesia: ["components/koesia/koesia-navbar.tsx", "components/koesia/koesia-collections.tsx"],
  slate: ["components/slate/slate-navbar.tsx", "components/slate/slate-hero.tsx"],
  baseline: ["components/baseline/baseline-hero.tsx"],
  bushkoppies: ["components/bushkoppies/bushkoppies-hero.tsx"],
  autopilot: ["components/autopilot/autopilot-navbar.tsx", "components/autopilot/autopilot-hero.tsx"],
  vibe2vibe: ["components/vibe2vibe/vibe2vibe-room.tsx"],
  loopsii: ["components/loopsii/loopsii-navbar.tsx", "components/loopsii/loopsii-hero.tsx"],
  norry: ["components/norry/norry-navbar.tsx", "components/norry/norry-hero.tsx"],
  avelion: ["components/avelion/avelion-navbar.tsx", "components/avelion/avelion-hero.tsx"],
  rove: ["components/rove/rove-navbar.tsx", "components/rove/rove-hero.tsx"],
  loket: ["components/loket/loket-queue.tsx", "components/loket/loket-departures.tsx"],
  sanggar: ["components/sanggar/sanggar-kite.tsx", "components/sanggar/sanggar-batik.tsx"],
  surya: ["components/surya/surya-hero.tsx"],
  uzu: ["components/uzu/uzu-hero.tsx"],
  ouiwill: ["components/ouiwill/ouiwill-hero.tsx"],
  niice: ["components/niice/niice-hero.tsx"],
  adamperlis: ["components/adamperlis/adam-navbar.tsx", "components/adamperlis/adam-hero.tsx"],
  lightorigins: ["components/lightorigins/light-navbar.tsx", "components/lightorigins/light-hero.tsx"],
  vonder: ["components/vonder/vonder-navbar.tsx", "components/vonder/vonder-hero.tsx"],
  fitosauna: ["components/fitosauna/fito-hero.tsx"],
  michelangelus: ["components/michelangelus/michel-navbar.tsx", "components/michelangelus/michel-hero.tsx"],
  pryzm: ["components/pryzm/pryzm-navbar.tsx", "components/pryzm/pryzm-hero.tsx"],
  napolitano: ["components/napolitano/nap-navbar.tsx", "components/napolitano/nap-hero.tsx"],
  acallforhelp: ["components/acallforhelp/cold-hero.tsx"],
  andreas: ["components/andreas/andreas-navbar.tsx", "components/andreas/andreas-hero.tsx"],
  oveay: ["components/oveay/oveay-navbar.tsx", "components/oveay/oveay-hero.tsx"],
};

// Styles that are not taken from a component have a page of their own, which brings its own fonts.
const pages = import.meta.glob<{ default: ComponentType }>("./specimens/*.tsx");
const site = new URLSearchParams(location.search).get("specimen") ?? "";
const load = pages[`./specimens/${site}.tsx`];
const Page = load && lazy(load);
if (!Page) void import("./previewFonts");

export default function SitePreview() {
  return (
    <>
      <style>{`
        html {overflow:hidden; scrollbar-gutter:auto}
        body {pointer-events:none}
        .site-agats > section, .site-ethiack > section {min-height:100svh}
        #root > div > header + section {min-height:calc(100svh - 76px)}
        .site-6g-studio .aspect-video {height:255px}
        .site-booleansequence section {padding-block:64px}
        .site-booleansequence section > div:last-child {min-height:530px}
        .site-portfolio h1 {font-size:175px !important}
        .site-koesia section > div {padding-top:18px; padding-bottom:18px}
        .site-koesia h2 {font-size:150px !important}
        /* No per-site translate/scale offsets: they compensated for the broken
           card scaling and pushed heroes into the top-left corner once the
           iframe is scaled to fill the preview (Styles.tsx). */
      `}</style>
      {Page && <PreviewBoundary><Page/></PreviewBoundary>}
      {Object.hasOwn(examples, site) && (
        <PreviewBoundary>
          <div className={"site-" + site}>
            {examples[site].map(path => {
              const Preview = previews[path];
              return <Preview key={path}/>;
            })}
          </div>
        </PreviewBoundary>
      )}
    </>
  );
}
