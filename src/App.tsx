import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ClipboardCopy,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import registry from "../registry.json";
import HeroSimple from "../components/hero/hero-simple";
import NavbarSimple from "../components/navbar/navbar-simple";
import EcommerceCatalog from "../components/catalog/ecommerce-catalog";
import EcommerceNavbar from "../components/catalog/ecommerce-navbar";
import EcommerceHero from "../components/catalog/ecommerce-hero";
import EcommerceFilterSidebar from "../components/catalog/ecommerce-filter-sidebar";
import EcommerceProductCard from "../components/catalog/ecommerce-product-card";
import EcommerceSortToolbar from "../components/catalog/ecommerce-sort-toolbar";
import heroSource from "../components/hero/hero-simple.tsx?raw";
import navbarSource from "../components/navbar/navbar-simple.tsx?raw";
import catalogSource from "../components/catalog/ecommerce-catalog.tsx?raw";
import ecommerceNavbarSource from "../components/catalog/ecommerce-navbar.tsx?raw";
import ecommerceHeroSource from "../components/catalog/ecommerce-hero.tsx?raw";
import ecommerceFilterSidebarSource from "../components/catalog/ecommerce-filter-sidebar.tsx?raw";
import ecommerceProductCardSource from "../components/catalog/ecommerce-product-card.tsx?raw";
import ecommerceSortToolbarSource from "../components/catalog/ecommerce-sort-toolbar.tsx?raw";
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
import maguguProductCardSource from "../components/magugu/magugu-product-card.tsx?raw";
import maguguEditorialMosaicSource from "../components/magugu/magugu-editorial-mosaic.tsx?raw";
import maguguCampaignBannerSource from "../components/magugu/magugu-campaign-banner.tsx?raw";
import sixGStudioNavbarSource from "../components/6g-studio/6g-studio-navbar.tsx?raw";
import sixGStudioHeroSource from "../components/6g-studio/6g-studio-hero.tsx?raw";
import sixGStudioWorksListSource from "../components/6g-studio/6g-studio-works-list.tsx?raw";
import sixGStudioClientsSource from "../components/6g-studio/6g-studio-clients.tsx?raw";
import sixGStudioAboutSource from "../components/6g-studio/6g-studio-about.tsx?raw";
import sixGStudioFooterSource from "../components/6g-studio/6g-studio-footer.tsx?raw";
import sixGStudioLightboxSource from "../components/6g-studio/6g-studio-lightbox.tsx?raw";
import orangepandaNavbarSource from "../components/orangepanda/orangepanda-navbar.tsx?raw";
import orangepandaHeroSource from "../components/orangepanda/orangepanda-hero.tsx?raw";
import orangepandaClientsSource from "../components/orangepanda/orangepanda-clients.tsx?raw";
import orangepandaCollectionsSource from "../components/orangepanda/orangepanda-collections.tsx?raw";
import orangepandaProjectsSource from "../components/orangepanda/orangepanda-projects.tsx?raw";
import orangepandaAboutSource from "../components/orangepanda/orangepanda-about.tsx?raw";
import orangepandaFormatsSource from "../components/orangepanda/orangepanda-formats.tsx?raw";
import orangepandaVenuesSource from "../components/orangepanda/orangepanda-venues.tsx?raw";
import orangepandaCtaSource from "../components/orangepanda/orangepanda-cta.tsx?raw";
import orangepandaFooterSource from "../components/orangepanda/orangepanda-footer.tsx?raw";
import mentaledgeHeroSource from "../components/mentaledge/mentaledge-hero.tsx?raw";
import mentaledgeNavbarSource from "../components/mentaledge/mentaledge-navbar.tsx?raw";
import agatsHeroSource from "../components/agats/agats-hero.tsx?raw";
import agatsServicesAccordionSource from "../components/agats/agats-services-accordion.tsx?raw";
import agatsFeaturedWorkSource from "../components/agats/agats-featured-work.tsx?raw";
import portfolioNavbarSource from "../components/portfolio/portfolio-navbar.tsx?raw";
import portfolioHeroSource from "../components/portfolio/portfolio-hero.tsx?raw";
import portfolioIntroSource from "../components/portfolio/portfolio-intro.tsx?raw";
import portfolioFeaturedSource from "../components/portfolio/portfolio-featured.tsx?raw";
import portfolioWorkGridSource from "../components/portfolio/portfolio-work-grid.tsx?raw";
import portfolioProjectDetailSource from "../components/portfolio/portfolio-project-detail.tsx?raw";
import portfolioProcessSource from "../components/portfolio/portfolio-process.tsx?raw";
import portfolioOutroSource from "../components/portfolio/portfolio-outro.tsx?raw";
import portfolioFooterSource from "../components/portfolio/portfolio-footer.tsx?raw";
import portfolioContactFormSource from "../components/portfolio/portfolio-contact-form.tsx?raw";
import portfolioAboutSource from "../components/portfolio/portfolio-about.tsx?raw";
import portfolioSelectedWorkSource from "../components/portfolio/portfolio-selected-work.tsx?raw";
import portfolioServicesProcessSource from "../components/portfolio/portfolio-services-process.tsx?raw";
import sjsPrimeCutsSource from "../components/portfolio/sjs-prime-cuts.tsx?raw";
import sjsDeepDivesSource from "../components/portfolio/sjs-deep-dives.tsx?raw";

import FineActsIntroLoader from "../components/fineacts/fineacts-intro-loader";
import fineActsIntroLoaderSource from "../components/fineacts/fineacts-intro-loader.tsx?raw";

import FineActsNavbar from "../components/fineacts/fineacts-navbar";
import fineActsNavbarSource from "../components/fineacts/fineacts-navbar.tsx?raw";

import FineActsHero from "../components/fineacts/fineacts-hero";
import fineActsHeroSource from "../components/fineacts/fineacts-hero.tsx?raw";

import FineActsWork from "../components/fineacts/fineacts-work";
import fineActsWorkSource from "../components/fineacts/fineacts-work.tsx?raw";

import FineActsServices from "../components/fineacts/fineacts-services";
import fineActsServicesSource from "../components/fineacts/fineacts-services.tsx?raw";

import FineActsStats from "../components/fineacts/fineacts-stats";
import fineActsStatsSource from "../components/fineacts/fineacts-stats.tsx?raw";

import FineActsJournal from "../components/fineacts/fineacts-journal";
import fineActsJournalSource from "../components/fineacts/fineacts-journal.tsx?raw";

import FineActsPartners from "../components/fineacts/fineacts-partners";
import fineActsPartnersSource from "../components/fineacts/fineacts-partners.tsx?raw";

import FineActsSpinWheels from "../components/fineacts/fineacts-spin-wheels";
import fineActsSpinWheelsSource from "../components/fineacts/fineacts-spin-wheels.tsx?raw";

import FineActsNewsletter from "../components/fineacts/fineacts-newsletter";
import fineActsNewsletterSource from "../components/fineacts/fineacts-newsletter.tsx?raw";

import FineActsFooter from "../components/fineacts/fineacts-footer";
import fineActsFooterSource from "../components/fineacts/fineacts-footer.tsx?raw";

import EthiackNavbar from "../components/ethiack/ethiack-navbar";
import ethiackNavbarSource from "../components/ethiack/ethiack-navbar.tsx?raw";

import EthiackHero from "../components/ethiack/ethiack-hero";
import ethiackHeroSource from "../components/ethiack/ethiack-hero.tsx?raw";

import EthiackLogoStrip from "../components/ethiack/ethiack-logo-strip";
import ethiackLogoStripSource from "../components/ethiack/ethiack-logo-strip.tsx?raw";

import EthiackIntroNewsletter from "../components/ethiack/ethiack-intro-newsletter";
import ethiackIntroNewsletterSource from "../components/ethiack/ethiack-intro-newsletter.tsx?raw";

import EthiackIssue from "../components/ethiack/ethiack-issue";
import ethiackIssueSource from "../components/ethiack/ethiack-issue.tsx?raw";

import EthiackSolution from "../components/ethiack/ethiack-solution";
import ethiackSolutionSource from "../components/ethiack/ethiack-solution.tsx?raw";

import EthiackHackian from "../components/ethiack/ethiack-hackian";
import ethiackHackianSource from "../components/ethiack/ethiack-hackian.tsx?raw";

import EthiackStats from "../components/ethiack/ethiack-stats";
import ethiackStatsSource from "../components/ethiack/ethiack-stats.tsx?raw";

import EthiackSeePanel from "../components/ethiack/ethiack-see-panel";
import ethiackSeePanelSource from "../components/ethiack/ethiack-see-panel.tsx?raw";

import EthiackTestPanel from "../components/ethiack/ethiack-test-panel";
import ethiackTestPanelSource from "../components/ethiack/ethiack-test-panel.tsx?raw";

import EthiackActPanel from "../components/ethiack/ethiack-act-panel";
import ethiackActPanelSource from "../components/ethiack/ethiack-act-panel.tsx?raw";

import EthiackPlatform from "../components/ethiack/ethiack-platform";
import ethiackPlatformSource from "../components/ethiack/ethiack-platform.tsx?raw";

import EthiackUseCases from "../components/ethiack/ethiack-use-cases";
import ethiackUseCasesSource from "../components/ethiack/ethiack-use-cases.tsx?raw";

import EthiackImpact from "../components/ethiack/ethiack-impact";
import ethiackImpactSource from "../components/ethiack/ethiack-impact.tsx?raw";

import EthiackCta from "../components/ethiack/ethiack-cta";
import ethiackCtaSource from "../components/ethiack/ethiack-cta.tsx?raw";

import EthiackFooter from "../components/ethiack/ethiack-footer";
import ethiackFooterSource from "../components/ethiack/ethiack-footer.tsx?raw";

import ContentarchLoader from "../components/content-architecture/contentarch-loader";
import contentarchLoaderSource from "../components/content-architecture/contentarch-loader.tsx?raw";
import ContentarchNavbar from "../components/content-architecture/contentarch-navbar";
import contentarchNavbarSource from "../components/content-architecture/contentarch-navbar.tsx?raw";
import ContentarchHero from "../components/content-architecture/contentarch-hero";
import contentarchHeroSource from "../components/content-architecture/contentarch-hero.tsx?raw";
import ContentarchCost from "../components/content-architecture/contentarch-cost";
import contentarchCostSource from "../components/content-architecture/contentarch-cost.tsx?raw";
import ContentarchFeatures from "../components/content-architecture/contentarch-features";
import contentarchFeaturesSource from "../components/content-architecture/contentarch-features.tsx?raw";
import ContentarchRepo from "../components/content-architecture/contentarch-repo";
import contentarchRepoSource from "../components/content-architecture/contentarch-repo.tsx?raw";
import ContentarchShowcase from "../components/content-architecture/contentarch-showcase";
import contentarchShowcaseSource from "../components/content-architecture/contentarch-showcase.tsx?raw";
import ContentarchTestimonials from "../components/content-architecture/contentarch-testimonials";
import contentarchTestimonialsSource from "../components/content-architecture/contentarch-testimonials.tsx?raw";
import ContentarchPricing from "../components/content-architecture/contentarch-pricing";
import contentarchPricingSource from "../components/content-architecture/contentarch-pricing.tsx?raw";
import ContentarchFaq from "../components/content-architecture/contentarch-faq";
import contentarchFaqSource from "../components/content-architecture/contentarch-faq.tsx?raw";
import ContentarchCta from "../components/content-architecture/contentarch-cta";
import contentarchCtaSource from "../components/content-architecture/contentarch-cta.tsx?raw";
import ContentarchFooter from "../components/content-architecture/contentarch-footer";
import contentarchFooterSource from "../components/content-architecture/contentarch-footer.tsx?raw";

import BooleansequenceLoader from "../components/booleansequence/booleansequence-loader";
import booleansequenceLoaderSource from "../components/booleansequence/booleansequence-loader.tsx?raw";
import BooleansequenceNavbar from "../components/booleansequence/booleansequence-navbar";
import booleansequenceNavbarSource from "../components/booleansequence/booleansequence-navbar.tsx?raw";
import BooleansequenceHero from "../components/booleansequence/booleansequence-hero";
import booleansequenceHeroSource from "../components/booleansequence/booleansequence-hero.tsx?raw";
import BooleansequenceConcept from "../components/booleansequence/booleansequence-concept";
import booleansequenceConceptSource from "../components/booleansequence/booleansequence-concept.tsx?raw";
import BooleansequenceSociety from "../components/booleansequence/booleansequence-society";
import booleansequenceSocietySource from "../components/booleansequence/booleansequence-society.tsx?raw";
import BooleansequenceVerbs from "../components/booleansequence/booleansequence-verbs";
import booleansequenceVerbsSource from "../components/booleansequence/booleansequence-verbs.tsx?raw";
import BooleansequenceAlphabets from "../components/booleansequence/booleansequence-alphabets";
import booleansequenceAlphabetsSource from "../components/booleansequence/booleansequence-alphabets.tsx?raw";
import BooleansequencePlayground from "../components/booleansequence/booleansequence-playground";
import booleansequencePlaygroundSource from "../components/booleansequence/booleansequence-playground.tsx?raw";
import BooleansequenceExhibition from "../components/booleansequence/booleansequence-exhibition";
import booleansequenceExhibitionSource from "../components/booleansequence/booleansequence-exhibition.tsx?raw";
import BooleansequenceFooter from "../components/booleansequence/booleansequence-footer";
import booleansequenceFooterSource from "../components/booleansequence/booleansequence-footer.tsx?raw";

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

const ENTRIES = registry as RegistryEntry[];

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

const SOURCE: Record<string, string> = {
  "hero-simple": heroSource,
  "navbar-simple": navbarSource,
  "ecommerce-catalog": catalogSource,
  "ecommerce-navbar": ecommerceNavbarSource,
  "ecommerce-hero": ecommerceHeroSource,
  "ecommerce-filter-sidebar": ecommerceFilterSidebarSource,
  "ecommerce-product-card": ecommerceProductCardSource,
  "ecommerce-sort-toolbar": ecommerceSortToolbarSource,
  "portfolio-navbar": portfolioNavbarSource,
  "portfolio-hero": portfolioHeroSource,
  "portfolio-intro": portfolioIntroSource,
  "portfolio-featured": portfolioFeaturedSource,
  "portfolio-work-grid": portfolioWorkGridSource,
  "portfolio-project-detail": portfolioProjectDetailSource,
  "portfolio-process": portfolioProcessSource,
  "portfolio-outro": portfolioOutroSource,
  "portfolio-footer": portfolioFooterSource,
  "portfolio-contact-form": portfolioContactFormSource,
  "portfolio-about": portfolioAboutSource,
  "portfolio-selected-work": portfolioSelectedWorkSource,
  "portfolio-services-process": portfolioServicesProcessSource,
  "sjs-prime-cuts": sjsPrimeCutsSource,
  "sjs-deep-dives": sjsDeepDivesSource,
  "agats-hero": agatsHeroSource,
  "agats-services-accordion": agatsServicesAccordionSource,
  "agats-featured-work": agatsFeaturedWorkSource,
  "magugu-product-card": maguguProductCardSource,
  "magugu-editorial-mosaic": maguguEditorialMosaicSource,
  "magugu-campaign-banner": maguguCampaignBannerSource,
  "6g-studio-navbar": sixGStudioNavbarSource,
  "6g-studio-hero": sixGStudioHeroSource,
  "6g-studio-works-list": sixGStudioWorksListSource,
  "6g-studio-clients": sixGStudioClientsSource,
  "6g-studio-about": sixGStudioAboutSource,
  "6g-studio-footer": sixGStudioFooterSource,
  "6g-studio-lightbox": sixGStudioLightboxSource,
  "orangepanda-navbar": orangepandaNavbarSource,
  "orangepanda-hero": orangepandaHeroSource,
  "orangepanda-clients": orangepandaClientsSource,
  "orangepanda-collections": orangepandaCollectionsSource,
  "orangepanda-projects": orangepandaProjectsSource,
  "orangepanda-about": orangepandaAboutSource,
  "orangepanda-formats": orangepandaFormatsSource,
  "orangepanda-venues": orangepandaVenuesSource,
  "orangepanda-cta": orangepandaCtaSource,
  "orangepanda-footer": orangepandaFooterSource,
  "mentaledge-hero": mentaledgeHeroSource,
  "mentaledge-navbar": mentaledgeNavbarSource,
  "ethiack-footer": ethiackFooterSource,
  "ethiack-cta": ethiackCtaSource,
  "ethiack-impact": ethiackImpactSource,
  "ethiack-use-cases": ethiackUseCasesSource,
  "ethiack-platform": ethiackPlatformSource,
  "ethiack-act-panel": ethiackActPanelSource,
  "ethiack-test-panel": ethiackTestPanelSource,
  "ethiack-see-panel": ethiackSeePanelSource,
  "ethiack-stats": ethiackStatsSource,
  "ethiack-hackian": ethiackHackianSource,
  "ethiack-solution": ethiackSolutionSource,
  "ethiack-issue": ethiackIssueSource,
  "ethiack-intro-newsletter": ethiackIntroNewsletterSource,
  "ethiack-logo-strip": ethiackLogoStripSource,
  "ethiack-hero": ethiackHeroSource,
  "ethiack-navbar": ethiackNavbarSource,
  "fineacts-footer": fineActsFooterSource,
  "fineacts-newsletter": fineActsNewsletterSource,
  "fineacts-spin-wheels": fineActsSpinWheelsSource,
  "fineacts-partners": fineActsPartnersSource,
  "fineacts-journal": fineActsJournalSource,
  "fineacts-stats": fineActsStatsSource,
  "fineacts-services": fineActsServicesSource,
  "fineacts-work": fineActsWorkSource,
  "fineacts-hero": fineActsHeroSource,
  "fineacts-navbar": fineActsNavbarSource,
  "fineacts-intro-loader": fineActsIntroLoaderSource,
  "contentarch-loader": contentarchLoaderSource,
  "contentarch-navbar": contentarchNavbarSource,
  "contentarch-hero": contentarchHeroSource,
  "contentarch-cost": contentarchCostSource,
  "contentarch-features": contentarchFeaturesSource,
  "contentarch-repo": contentarchRepoSource,
  "contentarch-showcase": contentarchShowcaseSource,
  "contentarch-testimonials": contentarchTestimonialsSource,
  "contentarch-pricing": contentarchPricingSource,
  "contentarch-faq": contentarchFaqSource,
  "contentarch-cta": contentarchCtaSource,
  "contentarch-footer": contentarchFooterSource,
  "booleansequence-loader": booleansequenceLoaderSource,
  "booleansequence-navbar": booleansequenceNavbarSource,
  "booleansequence-hero": booleansequenceHeroSource,
  "booleansequence-concept": booleansequenceConceptSource,
  "booleansequence-society": booleansequenceSocietySource,
  "booleansequence-verbs": booleansequenceVerbsSource,
  "booleansequence-alphabets": booleansequenceAlphabetsSource,
  "booleansequence-playground": booleansequencePlaygroundSource,
  "booleansequence-exhibition": booleansequenceExhibitionSource,
  "booleansequence-footer": booleansequenceFooterSource,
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
    <div className="flex items-center gap-1.5" aria-label="Palet warna">
      {palette.map((hex) => (
        <button
          key={hex}
          type="button"
          title={`Salin ${hex}`}
          aria-label={`Salin warna ${hex}`}
          className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-110"
          style={{ backgroundColor: hex }}
          onClick={async (e) => {
            e.stopPropagation();
            if (await copyText(hex)) onCopied(hex);
          }}
        />
      ))}
      <span className="ml-1 font-mono text-[11px] text-ink/50">{palette[0]}</span>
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
      className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE4]"
    >
      <div
        ref={contentRef}
        className="pointer-events-none absolute top-0 left-0 select-none"
        style={{
          width: designWidth,
          transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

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
    });
  }, [query, category]);

  const isFiltering = query.trim() !== "" || category !== "Semua";
  const selected = ENTRIES.find((e) => e.id === selectedId) ?? null;
  const SelectedPreview = selected ? PREVIEW[selected.id] : null;

  const flashCopied = (label: string) => {
    setCopied(label);
    window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("Semua");
  };

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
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
            <a
              href="https://ui-component-vault.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-semibold tracking-[0.18em] text-ink/60 uppercase hover:text-ink hover:underline"
            >
              Live ↗
            </a>
          </nav>
          <p className="font-mono text-xs font-medium tabular-nums">
            {String(ENTRIES.length).padStart(2, "0")} KOMPONEN
          </p>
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
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <label className="flex min-w-[220px] flex-1 items-center gap-3 border-b border-ink/25 pb-2 focus-within:border-ink">
            <span className="sr-only">Cari komponen</span>
            <Search className="h-4 w-4 shrink-0 text-ink/40" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, kategori, atau path…"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink/40"
            />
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

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
            {categories.map((cat) => {
              const count =
                cat === "Semua" ? ENTRIES.length : (categoryCounts.get(cat) ?? 0);
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition duration-200 ${
                    active
                      ? "border-transparent font-bold"
                      : "border-hairline bg-white text-ink/70 hover:border-ink"
                  }`}
                  style={active ? { backgroundColor: ACCENT } : undefined}
                >
                  {cat}{" "}
                  <span className="font-mono text-[11px] tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
            {isFiltering && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[13px] font-medium hover:border-ink"
              >
                Reset <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex shrink-0 overflow-hidden rounded-full border border-hairline"
            role="group"
            aria-label="Tampilan katalog"
          >
            <button
              type="button"
              aria-pressed={view === "grid"}
              aria-label="Tampilan grid"
              onClick={() => setView("grid")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium transition ${
                view === "grid" ? "bg-ink text-white" : "bg-white text-ink/70 hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" /> Grid
            </button>
            <button
              type="button"
              aria-pressed={view === "index"}
              aria-label="Tampilan index"
              onClick={() => setView("index")}
              className={`flex items-center gap-1.5 border-l border-hairline px-3.5 py-1.5 text-[13px] font-medium transition ${
                view === "index" ? "bg-ink text-white" : "bg-white text-ink/70 hover:text-ink"
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" /> Index
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase" aria-live="polite">
          Menampilkan {filtered.length} dari {ENTRIES.length} komponen
          {category !== "Semua" ? ` · ${category}` : ""}
          {query.trim() ? ` · “${query.trim()}”` : ""}
        </p>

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
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => {
              const Preview = PREVIEW[entry.id];
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className="group flex h-full w-full flex-col overflow-hidden border border-hairline bg-white text-left transition duration-200 hover:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-ink"
                  >
                    <div className="relative overflow-hidden border-b border-hairline bg-[#ECEAE4]">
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
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium tabular-nums transition duration-200 group-hover:bg-[#D9F24F] group-hover:px-1">
                          {indexOf(entry)}
                        </span>
                        <h2 className="font-display text-xl font-bold tracking-tight">
                          {entry.name}
                        </h2>
                      </div>
                      <p className="mt-1 pl-8 text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap text-ink/50 uppercase">
                        {entry.category} · {entry.added}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">
                        {entry.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                        <PaletteSwatches
                          palette={entry.palette}
                          onCopied={(hex) => flashCopied(`Warna ${hex} disalin`)}
                        />
                        <code
                          title={entry.path}
                          className="min-w-0 font-mono text-[11px] text-ink/50"
                        >
                          {entry.path.split("/").pop()}
                        </code>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          /* Index view */
          <div className="mt-8 overflow-x-auto border border-hairline bg-white">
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
      <footer className="border-t border-hairline">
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

      {/* Detail full-screen */}
      {selected && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${selected.name}`}
        >
          <div className="flex min-h-full w-full flex-col bg-paper">
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-hairline bg-paper px-5 py-4 lg:px-10">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Kembali ke katalog
                </button>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-2.5 py-1 font-mono text-xs font-bold tabular-nums"
                    style={{ backgroundColor: ACCENT }}
                  >
                    {indexOf(selected)}
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {selected.name}
                  </h2>
                </div>
                <p className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  {selected.category} · Ditambahkan {selected.added}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const source = SOURCE[selected.id];
                    if (source && (await copyText(source)))
                      flashCopied("Kode komponen disalin");
                  }}
                  disabled={!SOURCE[selected.id]}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-ink disabled:opacity-40"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                  Salin Kode
                </button>
                {selected.aiPrompt && (
                  <button
                    type="button"
                    onClick={async () => {
                      if (await copyText(selected.aiPrompt ?? ""))
                        flashCopied("Prompt AI disalin");
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-medium hover:border-ink"
                  >
                    <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                    Salin Prompt AI
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Tutup detail"
                  onClick={() => setSelectedId(null)}
                  className="rounded-full border border-hairline bg-white p-2 hover:border-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                {copied && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-ink/70">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {copied}
                  </span>
                )}
              </div>
            </div>

            {/* Cara pakai — 3 langkah */}
            <div className="border-b border-hairline px-5 py-3 lg:px-10">
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-ink/70">
                <li className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ backgroundColor: ACCENT }}
                  >
                    1
                  </span>
                  Salin kode
                </li>
                <li aria-hidden="true" className="text-ink/30">
                  →
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ backgroundColor: ACCENT }}
                  >
                    2
                  </span>
                  Tempel ke{" "}
                  <code className="font-mono text-[12px] text-ink">
                    {selected.path}
                  </code>{" "}
                  di proyekmu
                </li>
                <li aria-hidden="true" className="text-ink/30">
                  →
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ backgroundColor: ACCENT }}
                  >
                    3
                  </span>
                  Import &amp; pakai{" "}
                  <span className="text-ink/50">
                    (butuh React + Tailwind + lucide-react)
                  </span>
                </li>
              </ol>
            </div>

            {/* Scorecard */}
            <dl className="grid grid-cols-2 gap-6 border-b border-hairline px-5 py-6 md:grid-cols-5 lg:px-10">
              <div>
                <dd className="font-display text-3xl font-extrabold tabular-nums">
                  {indexOf(selected)}
                </dd>
                <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  No.
                </dt>
              </div>
              <div>
                <dd className="font-display text-3xl font-extrabold">{selected.category}</dd>
                <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  Kategori
                </dt>
              </div>
              <div>
                <dd className="font-display text-xl leading-9 font-extrabold break-words">
                  {selected.font}
                </dd>
                <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  Font
                </dt>
              </div>
              <div>
                <dd className="font-display text-3xl font-extrabold tabular-nums">
                  {selected.palette.length} warna
                </dd>
                <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  Palet
                </dt>
              </div>
              <div>
                <dd className="font-display text-3xl font-extrabold tabular-nums">
                  {selected.added}
                </dd>
                <dt className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  Ditambahkan
                </dt>
              </div>
            </dl>

            <div className="border-b border-hairline">
              {SelectedPreview ? (
                SMALL_DETAIL_IDS.has(selected.id) ? (
                  <div
                    className={`mx-auto w-full ${DETAIL_PREVIEW_WIDTH[selected.id] ?? "max-w-5xl"} px-5 py-8 lg:px-10`}
                  >
                    <SelectedPreview />
                  </div>
                ) : (
                  <SelectedPreview />
                )
              ) : (
                <p className="px-6 py-10 text-sm text-ink/50">
                  Preview belum terdaftar untuk komponen ini.
                </p>
              )}
            </div>

            <div className="mx-auto w-full max-w-3xl space-y-6 px-5 py-8 lg:px-10">
              <p className="text-[15px] leading-relaxed text-ink/70">
                {selected.description}
              </p>

              {selected.aiPrompt && (
                <section>
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                    Prompt AI
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    Tempel ke v0 / ChatGPT / Claude / Cursor untuk membuat
                    ulang komponen ini.
                  </p>
                  <div className="mt-3 max-h-72 overflow-x-auto overflow-y-auto rounded-lg border border-hairline bg-white px-5 py-5 font-mono text-xs leading-[1.75] break-words whitespace-pre-wrap text-ink/80">
                    {selected.aiPrompt?.trim()}
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (await copyText(selected.aiPrompt ?? ""))
                        flashCopied("Prompt AI disalin");
                    }}
                    className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-ink"
                    style={{ backgroundColor: ACCENT }}
                  >
                    <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                    Salin prompt AI
                  </button>
                  {copied === "Prompt AI disalin" && (
                    <span className="ml-3 inline-flex items-center gap-1.5 text-sm text-ink/70">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {copied}
                    </span>
                  )}
                </section>
              )}

              <section>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                  Palet warna
                </h3>
                <ul className="mt-3 space-y-2">
                  {selected.palette.map((hex) => (
                    <li key={hex} className="flex items-center gap-3 text-sm">
                      <span
                        className="h-6 w-6 rounded border border-black/10"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      <code className="font-mono">{hex}</code>
                      <button
                        type="button"
                        className="text-ink/50 underline underline-offset-2 hover:text-ink"
                        onClick={async () => {
                          if (await copyText(hex)) flashCopied(`Warna ${hex} disalin`);
                        }}
                      >
                        Salin
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                    Font
                  </dt>
                  <dd className="mt-1">{selected.font}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                    Struktur layout
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    {LAYOUT_BY_ID[selected.id] ?? "Lihat file komponen untuk detail layout."}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                    Path file
                  </dt>
                  <dd className="mt-1 font-mono text-[13px]">{selected.path}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    const source = SOURCE[selected.id];
                    if (source && (await copyText(source)))
                      flashCopied("Kode komponen disalin");
                  }}
                  disabled={!SOURCE[selected.id]}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-ink disabled:opacity-40"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                  Salin kode
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (await copyText(selected.path)) flashCopied("Path disalin");
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-2.5 text-sm font-medium hover:border-ink"
                >
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                  Salin path
                </button>
                {copied && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-ink/70">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {copied}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
