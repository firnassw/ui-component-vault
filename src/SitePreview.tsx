import Store from "../components/catalog/ecommerce-catalog";
import AgatsHero from "../components/agats/agats-hero";
import MentalHero from "../components/mentaledge/mentaledge-hero";
import BooleanHero from "../components/booleansequence/booleansequence-hero";
import BooleanNav from "../components/booleansequence/booleansequence-navbar";
import PortfolioHero from "../components/portfolio/portfolio-hero";
import PortfolioNav from "../components/portfolio/portfolio-navbar";
import FineHero from "../components/fineacts/fineacts-hero";
import FineNav from "../components/fineacts/fineacts-navbar";
import EthiackHero from "../components/ethiack/ethiack-hero";
import OrangeHero from "../components/orangepanda/orangepanda-hero";
import OrangeNav from "../components/orangepanda/orangepanda-navbar";
import StudioHero from "../components/6g-studio/6g-studio-hero";
import DwellNav from "../components/dwell/dwell-navbar";
import DwellHero from "../components/dwell/dwell-hero";
import KoesiaNav from "../components/koesia/koesia-navbar";
import KoesiaCollections from "../components/koesia/koesia-collections";
import SlateNav from "../components/slate/slate-navbar";
import SlateHero from "../components/slate/slate-hero";
import BaselineHero from "../components/baseline/baseline-hero";
import BushHero from "../components/bushkoppies/bushkoppies-hero";
import AutopilotNav from "../components/autopilot/autopilot-navbar";
import AutopilotHero from "../components/autopilot/autopilot-hero";
import VibeRoom from "../components/vibe2vibe/vibe2vibe-room";
import LoopsiiNav from "../components/loopsii/loopsii-navbar";
import LoopsiiHero from "../components/loopsii/loopsii-hero";
import NorryNav from "../components/norry/norry-navbar";
import NorryHero from "../components/norry/norry-hero";
import AvelionNav from "../components/avelion/avelion-navbar";
import AvelionHero from "../components/avelion/avelion-hero";
import RoveNav from "../components/rove/rove-navbar";
import RoveHero from "../components/rove/rove-hero";

const examples = {
  agats: <AgatsHero/>,
  mentaledge: <MentalHero/>,
  booleansequence: <><BooleanNav/><BooleanHero/></>,
  portfolio: <><PortfolioNav/><PortfolioHero/></>,
  fineacts: <><FineNav/><FineHero/></>,
  ethiack: <EthiackHero/>,
  orangepanda: <><OrangeNav/><OrangeHero/></>,
  "6g-studio": <StudioHero/>,
  ecommerce: <Store/>,
  dwell: <><DwellNav/><DwellHero/></>,
  koesia: <><KoesiaNav/><KoesiaCollections/></>,
  slate: <><SlateNav/><SlateHero/></>,
  baseline: <BaselineHero/>,
  bushkoppies: <BushHero/>,
  autopilot: <><AutopilotNav/><AutopilotHero/></>,
  vibe2vibe: <VibeRoom/>,
  loopsii: <><LoopsiiNav/><LoopsiiHero/></>,
  norry: <><NorryNav/><NorryHero/></>,
  avelion: <><AvelionNav/><AvelionHero/></>,
  rove: <><RoveNav/><RoveHero/></>,
};

export default function SitePreview() {
  const site = new URLSearchParams(location.search).get("specimen") ?? "";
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
      {Object.hasOwn(examples, site) && <div className={"site-" + site}>{examples[site as keyof typeof examples]}</div>}
    </>
  );
}
