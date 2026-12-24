import { useResultsStart } from "./usePageScroll";
import SiteShell from "./SiteShell";
import CatalogSearch from "./CatalogSearch";
import { useNearViewport } from "./useNearViewport";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ClipboardCopy,
  LayoutGrid,
  List,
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

import DwellNavbar from "../components/dwell/dwell-navbar";
import DwellHero from "../components/dwell/dwell-hero";
import DwellIntro from "../components/dwell/dwell-intro";
import DwellPillars from "../components/dwell/dwell-pillars";
import DwellComparison from "../components/dwell/dwell-comparison";
import DwellRegister from "../components/dwell/dwell-register";
import DwellFaq from "../components/dwell/dwell-faq";
import DwellFooter from "../components/dwell/dwell-footer";

import KoesiaNavbar from "../components/koesia/koesia-navbar";
import KoesiaHero from "../components/koesia/koesia-hero";
import KoesiaCollections from "../components/koesia/koesia-collections";
import KoesiaEssence from "../components/koesia/koesia-essence";
import KoesiaFeatured from "../components/koesia/koesia-featured";
import KoesiaManifesto from "../components/koesia/koesia-manifesto";
import KoesiaContact from "../components/koesia/koesia-contact";
import KoesiaFooter from "../components/koesia/koesia-footer";

import SlateNavbar from "../components/slate/slate-navbar";
import SlateHero from "../components/slate/slate-hero";
import SlateTrusted from "../components/slate/slate-trusted";
import SlateShowcase from "../components/slate/slate-showcase";
import SlateStatement from "../components/slate/slate-statement";
import SlateTestimonials from "../components/slate/slate-testimonials";
import SlateSolutions from "../components/slate/slate-solutions";
import SlateProducts from "../components/slate/slate-products";
import SlateCta from "../components/slate/slate-cta";
import SlateFooter from "../components/slate/slate-footer";

import BaselineNavbar from "../components/baseline/baseline-navbar";
import BaselineHero from "../components/baseline/baseline-hero";
import BaselineManifesto from "../components/baseline/baseline-manifesto";
import BaselineCases from "../components/baseline/baseline-cases";
import BaselineClients from "../components/baseline/baseline-clients";
import BaselineAbout from "../components/baseline/baseline-about";
import BaselineProcess from "../components/baseline/baseline-process";
import BaselineFaq from "../components/baseline/baseline-faq";
import BaselineFooter from "../components/baseline/baseline-footer";

import BushkoppiesLoader from "../components/bushkoppies/bushkoppies-loader";
import BushkoppiesNavbar from "../components/bushkoppies/bushkoppies-navbar";
import BushkoppiesHero from "../components/bushkoppies/bushkoppies-hero";
import BushkoppiesTicker from "../components/bushkoppies/bushkoppies-ticker";
import BushkoppiesBelief from "../components/bushkoppies/bushkoppies-belief";
import BushkoppiesFixtures from "../components/bushkoppies/bushkoppies-fixtures";
import BushkoppiesLens from "../components/bushkoppies/bushkoppies-lens";
import BushkoppiesLineup from "../components/bushkoppies/bushkoppies-lineup";
import BushkoppiesClients from "../components/bushkoppies/bushkoppies-clients";
import BushkoppiesWall from "../components/bushkoppies/bushkoppies-wall";

import AutopilotPreloader from "../components/autopilot/autopilot-preloader";
import AutopilotNavbar from "../components/autopilot/autopilot-navbar";
import AutopilotHero from "../components/autopilot/autopilot-hero";
import AutopilotSteps from "../components/autopilot/autopilot-steps";
import AutopilotTakeoff from "../components/autopilot/autopilot-takeoff";
import AutopilotStories from "../components/autopilot/autopilot-stories";
import AutopilotStats from "../components/autopilot/autopilot-stats";
import AutopilotHalloffame from "../components/autopilot/autopilot-halloffame";
import AutopilotFaq from "../components/autopilot/autopilot-faq";
import AutopilotFooter from "../components/autopilot/autopilot-footer";

import Vibe2vibeLoader from "../components/vibe2vibe/vibe2vibe-loader";
import Vibe2vibeNavbar from "../components/vibe2vibe/vibe2vibe-navbar";
import Vibe2vibeRoom from "../components/vibe2vibe/vibe2vibe-room";
import Vibe2vibeDesk from "../components/vibe2vibe/vibe2vibe-desk";
import Vibe2vibeRace from "../components/vibe2vibe/vibe2vibe-race";
import Vibe2vibeOs from "../components/vibe2vibe/vibe2vibe-os";
import Vibe2vibeGraffiti from "../components/vibe2vibe/vibe2vibe-graffiti";
import Vibe2vibeBasket from "../components/vibe2vibe/vibe2vibe-basket";
import Vibe2vibeFooter from "../components/vibe2vibe/vibe2vibe-footer";

import LoopsiiLoader from "../components/loopsii/loopsii-loader";
import LoopsiiNavbar from "../components/loopsii/loopsii-navbar";
import LoopsiiHero from "../components/loopsii/loopsii-hero";
import LoopsiiIntro from "../components/loopsii/loopsii-intro";
import LoopsiiPain from "../components/loopsii/loopsii-pain";
import LoopsiiDashboard from "../components/loopsii/loopsii-dashboard";
import LoopsiiCost from "../components/loopsii/loopsii-cost";
import LoopsiiFeatures from "../components/loopsii/loopsii-features";
import LoopsiiIncluded from "../components/loopsii/loopsii-included";
import LoopsiiTestimonials from "../components/loopsii/loopsii-testimonials";
import LoopsiiPricing from "../components/loopsii/loopsii-pricing";
import LoopsiiRoadmap from "../components/loopsii/loopsii-roadmap";
import LoopsiiFaq from "../components/loopsii/loopsii-faq";
import LoopsiiFooter from "../components/loopsii/loopsii-footer";

import NorryNavbar from "../components/norry/norry-navbar";
import NorryHero from "../components/norry/norry-hero";
import NorryProjects from "../components/norry/norry-projects";
import NorryTeam from "../components/norry/norry-team";
import NorryServices from "../components/norry/norry-services";
import NorryFaq from "../components/norry/norry-faq";
import NorryCta from "../components/norry/norry-cta";
import NorryFooter from "../components/norry/norry-footer";

import AvelionLoader from "../components/avelion/avelion-loader";
import AvelionNavbar from "../components/avelion/avelion-navbar";
import AvelionHero from "../components/avelion/avelion-hero";
import AvelionSequence from "../components/avelion/avelion-sequence";
import AvelionFormat from "../components/avelion/avelion-format";
import AvelionCollections from "../components/avelion/avelion-collections";
import AvelionSwiss from "../components/avelion/avelion-swiss";
import AvelionOrigin from "../components/avelion/avelion-origin";
import AvelionLiquid from "../components/avelion/avelion-liquid";
import AvelionYourDrop from "../components/avelion/avelion-your-drop";
import AvelionTicker from "../components/avelion/avelion-ticker";
import AvelionDifferent from "../components/avelion/avelion-different";
import AvelionPaths from "../components/avelion/avelion-paths";
import AvelionStory from "../components/avelion/avelion-story";
import AvelionConnect from "../components/avelion/avelion-connect";
import AvelionFooter from "../components/avelion/avelion-footer";

import RoveNavbar from "../components/rove/rove-navbar";
import RoveHero from "../components/rove/rove-hero";
import RoveWork from "../components/rove/rove-work";
import RovePurpose from "../components/rove/rove-purpose";
import RoveServices from "../components/rove/rove-services";
import RovePartners from "../components/rove/rove-partners";
import RovePeople from "../components/rove/rove-people";
import RoveCta from "../components/rove/rove-cta";
import RoveFooter from "../components/rove/rove-footer";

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
  "dwell-navbar": DwellNavbar,
  "dwell-hero": DwellHero,
  "dwell-intro": DwellIntro,
  "dwell-pillars": DwellPillars,
  "dwell-comparison": DwellComparison,
  "dwell-register": DwellRegister,
  "dwell-faq": DwellFaq,
  "dwell-footer": DwellFooter,
  "koesia-navbar": KoesiaNavbar,
  "koesia-hero": KoesiaHero,
  "koesia-collections": KoesiaCollections,
  "koesia-essence": KoesiaEssence,
  "koesia-featured": KoesiaFeatured,
  "koesia-manifesto": KoesiaManifesto,
  "koesia-contact": KoesiaContact,
  "koesia-footer": KoesiaFooter,
  "slate-navbar": SlateNavbar,
  "slate-hero": SlateHero,
  "slate-trusted": SlateTrusted,
  "slate-showcase": SlateShowcase,
  "slate-statement": SlateStatement,
  "slate-testimonials": SlateTestimonials,
  "slate-solutions": SlateSolutions,
  "slate-products": SlateProducts,
  "slate-cta": SlateCta,
  "slate-footer": SlateFooter,
  "baseline-navbar": BaselineNavbar,
  "baseline-hero": BaselineHero,
  "baseline-manifesto": BaselineManifesto,
  "baseline-cases": BaselineCases,
  "baseline-clients": BaselineClients,
  "baseline-about": BaselineAbout,
  "baseline-process": BaselineProcess,
  "baseline-faq": BaselineFaq,
  "baseline-footer": BaselineFooter,
  "bushkoppies-loader": BushkoppiesLoader,
  "bushkoppies-navbar": BushkoppiesNavbar,
  "bushkoppies-hero": BushkoppiesHero,
  "bushkoppies-ticker": BushkoppiesTicker,
  "bushkoppies-belief": BushkoppiesBelief,
  "bushkoppies-fixtures": BushkoppiesFixtures,
  "bushkoppies-lens": BushkoppiesLens,
  "bushkoppies-lineup": BushkoppiesLineup,
  "bushkoppies-clients": BushkoppiesClients,
  "bushkoppies-wall": BushkoppiesWall,
  "autopilot-preloader": AutopilotPreloader,
  "autopilot-navbar": AutopilotNavbar,
  "autopilot-hero": AutopilotHero,
  "autopilot-steps": AutopilotSteps,
  "autopilot-takeoff": AutopilotTakeoff,
  "autopilot-stories": AutopilotStories,
  "autopilot-stats": AutopilotStats,
  "autopilot-halloffame": AutopilotHalloffame,
  "autopilot-faq": AutopilotFaq,
  "autopilot-footer": AutopilotFooter,
  "vibe2vibe-loader": Vibe2vibeLoader,
  "vibe2vibe-navbar": Vibe2vibeNavbar,
  "vibe2vibe-room": Vibe2vibeRoom,
  "vibe2vibe-desk": Vibe2vibeDesk,
  "vibe2vibe-race": Vibe2vibeRace,
  "vibe2vibe-os": Vibe2vibeOs,
  "vibe2vibe-graffiti": Vibe2vibeGraffiti,
  "vibe2vibe-basket": Vibe2vibeBasket,
  "vibe2vibe-footer": Vibe2vibeFooter,
  "loopsii-loader": LoopsiiLoader,
  "loopsii-navbar": LoopsiiNavbar,
  "loopsii-hero": LoopsiiHero,
  "loopsii-intro": LoopsiiIntro,
  "loopsii-pain": LoopsiiPain,
  "loopsii-dashboard": LoopsiiDashboard,
  "loopsii-cost": LoopsiiCost,
  "loopsii-features": LoopsiiFeatures,
  "loopsii-included": LoopsiiIncluded,
  "loopsii-testimonials": LoopsiiTestimonials,
  "loopsii-pricing": LoopsiiPricing,
  "loopsii-roadmap": LoopsiiRoadmap,
  "loopsii-faq": LoopsiiFaq,
  "loopsii-footer": LoopsiiFooter,
  "norry-navbar": NorryNavbar,
  "norry-hero": NorryHero,
  "norry-projects": NorryProjects,
  "norry-team": NorryTeam,
  "norry-services": NorryServices,
  "norry-faq": NorryFaq,
  "norry-cta": NorryCta,
  "norry-footer": NorryFooter,
  "avelion-loader": AvelionLoader,
  "avelion-navbar": AvelionNavbar,
  "avelion-hero": AvelionHero,
  "avelion-sequence": AvelionSequence,
  "avelion-format": AvelionFormat,
  "avelion-collections": AvelionCollections,
  "avelion-swiss": AvelionSwiss,
  "avelion-origin": AvelionOrigin,
  "avelion-liquid": AvelionLiquid,
  "avelion-your-drop": AvelionYourDrop,
  "avelion-ticker": AvelionTicker,
  "avelion-different": AvelionDifferent,
  "avelion-paths": AvelionPaths,
  "avelion-story": AvelionStory,
  "avelion-connect": AvelionConnect,
  "avelion-footer": AvelionFooter,
  "rove-navbar": RoveNavbar,
  "rove-hero": RoveHero,
  "rove-work": RoveWork,
  "rove-purpose": RovePurpose,
  "rove-services": RoveServices,
  "rove-partners": RovePartners,
  "rove-people": RovePeople,
  "rove-cta": RoveCta,
  "rove-footer": RoveFooter,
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
    "Marquee raksasa berjalan, statement kiri, tabel mono + tombol biru kanan.",  "dwell-navbar":
    "Bar olive, wordmark serif kiri, tautan mono + tombol menu bundar kanan, panel menu serif raksasa.",
  "dwell-hero":
    "Frame inset berborder langit di atas gradasi olive, kata serif raksasa tersebar, kartu video tengah, pill register.",
  "dwell-intro":
    "Pernyataan serif di kapur, rent/buy tercoret langit, pertanyaan jalan ketiga + meet Dwell.",
  "dwell-pillars":
    "3 panel janji bernomor, panel aktif olive gelap, CTA outline di tengah bawah.",
  "dwell-comparison":
    "Bg malam olive, toggle tahun 5/7/10, bar kekayaan langit vs moss, catatan ilustrasi.",
  "dwell-register":
    "Bg biru awan, tab serif living/trades/enquiry, input pill, panel terima kasih olive.",
  "dwell-faq":
    "Daftar pertanyaan serif raksasa, jawaban terbuka di panel olive + label video.",
  "dwell-footer":
    "Judul serif langit raksasa di malam olive, grid tautan mono, jam Melbourne, bar legal.",
  "koesia-navbar":
    "Bar gading h-[72px], wordmark lowercase kiri, tautan mono tengah, bahasa + pill katalog kanan.",
  "koesia-hero":
    "Gading, sofa cincin bersegmen cokelat tengah, headline lowercase raksasa kiri bawah, pill CTA tinta.",
  "koesia-collections":
    "Wordmark abu raksasa di belakang sofa cincin, miniatur kiri-kanan, strip nama koleksi berborder dengan aktif tinta.",
  "koesia-essence":
    "Statement lowercase besar kiri, kata Forma/Comfort/Emozione, dua paragraf material berhairline kanan.",
  "koesia-featured":
    "4 baris koleksi bernomor 01-04, nama raksasa + tagline, visual sofa bersegmen, hover aktif.",
  "koesia-manifesto":
    "Bg cacao gelap, headline raksasa dua frasa aksen pasir, paragraf + pill CTA gading, dekor segmen kanan.",
  "koesia-contact":
    "Headline lowercase kiri + dekor segmen, form garis bawah 2 kolom kanan, panel sukses tinta.",
  "koesia-footer":
    "Bg tinta, alamat + tautan mono + pill Instagram, wordmark gading raksasa, bar legal bawah.",
  "slate-navbar":
    "Bar offwhite, logo garis hijau + SLATE, nav pill abu tengah aktif putih, Log in + pill forest kanan.",
  "slate-hero":
    "Headline forest kiri, 3 kartu vertikal (tengah sky teks lime), pill prompt melayang, chip Define/Create/Collaborate.",
  "slate-trusted":
    "Judul trusted-by 400+ brands, grid 12 nama brand placeholder berhairline 2/3/6 kolom.",
  "slate-showcase":
    "List 7 produk kiri, panel kanan berubah warna per tab, tombol Discover.",
  "slate-statement":
    "Bg forest, kata raksasa bertumpuk aksen sky/lime, paragraf + CTA lime.",
  "slate-testimonials":
    "Judul daily workflow, grid 6 kartu kutipan, bintang hijau, avatar inisial berwarna.",
  "slate-solutions":
    "5 baris solusi raksasa, hover terisi warna palet, panah ArrowUpRight berputar.",
  "slate-products":
    "Judul everything in one place, grid 7 kartu produk ikon lucide + sel pengisi lime.",
  "slate-cta":
    "Gradasi lime-hijau, headline forest raksasa, pill CTA forest, dekor kartu sky/pink.",
  "slate-footer":
    "Bg forest, logo + tagline + sosial, 5 kolom tautan, bar legal bawah.",
  "baseline-navbar":
    "Bar terang, logo dua baris + bar hitam, label partner, nav vertikal bertumpuk kanan, Let's Talk.",
  "baseline-hero":
    "Grid hairline 2 kolom, tombol persegi hitam+abu kiri bawah, headline raksasa abu ke hitam + panel glitch hitam kanan, statistik serif bawah.",
  "baseline-manifesto":
    "Bg gelap #131313, statement besar kata per kata opacity bertingkat, aksen serif italic.",
  "baseline-cases":
    "3 baris case study, tag mono layanan, visual abstrak hitam-abu, metrik serif, hover aktif.",
  "baseline-clients":
    "Grid nama brand berhairline, statistik bukti serif 1M+ dan $100M+.",
  "baseline-about":
    "Statement raksasa 75+ brands, 3 kartu kutipan testimoni.",
  "baseline-process":
    "Proses 3 langkah bernomor 01-03, durasi, sub-blok The words/The look/The rules.",
  "baseline-faq":
    "FAQ tab kategori General/Scope/Pricing/Progress/Timelines/Legal + accordion.",
  "baseline-footer":
    "CTA penutup + footer #101010, kolom tautan label mono, paragraf philosophy, wordmark bar hitam.",
  "bushkoppies-loader":
    "Layar ink, counter condensed raksasa, Sports is culture, progress bar flare.",
  "bushkoppies-navbar":
    "Bar broadcast, wordmark condensed, nav uppercase tengah, indikator ON AIR berdenyut.",
  "bushkoppies-hero":
    "Hero siaran langsung, headline condensed cream raksasa kanan, blok Now showing + progress kiri bawah, pill Sound off.",
  "bushkoppies-ticker":
    "Bar ink, blok LIVE oranye, marquee nama klien segitiga gold, jam SAST live.",
  "bushkoppies-belief":
    "(01) The belief, headline condensed raksasa aksen flare di cream.",
  "bushkoppies-fixtures":
    "(02) The fixtures, tabel No./Client/Project/Discipline, panel preview hover.",
  "bushkoppies-lens":
    "(03) The lens, 4 kartu print bernomor label Live/Campaign/Design/Film.",
  "bushkoppies-lineup":
    "(04) The line-up, 6 posisi bola dipetakan ke layanan, baris interaktif.",
  "bushkoppies-clients":
    "(05) Played with, grid nama brand condensed raksasa hover flare.",
  "bushkoppies-wall":
    "(06) The wall penutup, headline Proof is in the play, dinding tile bisa digeser.",
  "autopilot-preloader":
    "Layar hitam, logo lingkaran, counter raksasa 0-100, progress bar tipis.",
  "autopilot-navbar":
    "Bar hitam, logo lingkaran + pill Menu, catatan illustrative, pill putih Launch a Fund, overlay menu.",
  "autopilot-hero":
    "Hero hitam, chip ticker + headline kiri, kartu chart kaca miring tengah, wordmark raksasa bawah kiri.",
  "autopilot-steps":
    "Step 01-03 tab interaktif, mockup ponsel CSS daftar saham + alokasi.",
  "autopilot-takeoff":
    "Perbandingan 10 tahun $56M vs $1B kurang dari setahun, bar CSS.",
  "autopilot-stories":
    "Carousel Pilot Stories, statistik AUM/subscribers/piloting since per kartu.",
  "autopilot-stats":
    "Tiga total raksasa $12.4B, $8.9M, $2B dengan label as of.",
  "autopilot-halloffame":
    "Baris nama Investing Legends hover, tautan Hall of Fame.",
  "autopilot-faq":
    "Accordion Most Asked Questions, 5 dari 20 item.",
  "autopilot-footer":
    "CTA tap + footer hitam, kolom tautan, wordmark raksasa, bar legal.",
  "vibe2vibe-loader":
    "Loader gelap, Accendo lo studio, progress lime, kredit dverso.",
  "vibe2vibe-navbar":
    "Title bar OS + dock kaca 6 ikon ruangan warna-warni berlabel.",
  "vibe2vibe-room":
    "Jendela OS, kamar kolase poster, meja speaker+laptop, kasur, CRT, dock warna-warni.",
  "vibe2vibe-desk":
    "Sampler Scrivania, pad 4x4 menyala, waveform, kartu track Spotify.",
  "vibe2vibe-race":
    "CRT balap scanline, jalan perspektif, HUD, leaderboard.",
  "vibe2vibe-os":
    "Emulasi OS desktop biru, ikon, jendela traffic-light, taskbar jam.",
  "vibe2vibe-graffiti":
    "Muro kolase poster, graffiti merah, pemilih warna semprot, tag klik.",
  "vibe2vibe-basket":
    "Canestro ring di dinding poster, skor dan streak.",
  "vibe2vibe-footer":
    "Penutup gelap, wordmark pixel, daftar ruangan, kredit, dock mini.",
};

const ACCENT = "#D9F24F";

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
    <p className="home-kicker">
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
        {visible && children}
      </div>
    </div>
  );
}

function Catalog() {
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
              const Preview = PREVIEW[entry.id];
              return (
                <li key={entry.id} className="vault-card group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition hover:border-ink/40 hover:shadow-md focus-within:border-ink">
                    <div inert className="vault-sample preview-contain relative w-full overflow-hidden border-b border-hairline">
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
            <table className="catalog-table w-full text-left">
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
        <Inspector entry={selected} layout={LAYOUT_BY_ID[selected.id]}
          position={filtered.indexOf(selected)} total={filtered.length}
          move={index => setSelectedId(filtered[index].id)}
          close={() => setSelectedId(null)} copy={copy} notice={copied}/>
      )}
    </SiteShell>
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
