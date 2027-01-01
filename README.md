<div align="center">

<img src="brand/vault-symbol-color.svg" alt="UI Component Vault logo" width="72" />

# UI Component Vault

**A living catalog of production-ready React components — dissected from real designs, rebuilt as clean single files, ready to drop into any project.**

[🔗 Live demo](https://ui-component-vault.vercel.app/) · [📦 Browse the catalog](https://ui-component-vault.vercel.app/registry.json) · [🤖 For AI: llms.txt](https://ui-component-vault.vercel.app/llms.txt)

![Components](https://img.shields.io/badge/components-287-111110)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6)

</div>

---

## What is this?

Most component libraries start from a blank page. This one starts from designs that already exist in the wild — a Dribbble shot, an agency site, a portfolio section — and rebuilds the best parts as **self-contained React + TypeScript + Tailwind components**: one file per component, responsive, with `lucide-react` icons and clean placeholder content. No private assets, no copied code.

Three collections are original instead of dissected. **Loket** is a ferry booking flow, from picking a seat to waiting in the queue. **Sanggar** is a craft workshop where every component runs a real engine: a cloth simulation, a loom, wax-resist batik, a pottery wheel, modelled gamelan bronze. **Tegel** is the everyday set: twenty controls every app needs, such as a button, dialog, table and date field, each fixing what usually annoys people about them. All three respond to their container instead of the viewport and need nothing beyond React and Tailwind.

Each component ships with its design tokens (palette, typography), a live preview, and an **AI prompt** that can recreate it in v0, ChatGPT, Claude, or Cursor.

## Features

- **Live previews** — every component renders in the dashboard at its design width, with grid and index views
- **Full-screen detail** — scorecard, palette, fonts, file path, and one-click **Copy code** / **Copy AI prompt**
- **Search & filter** — by name, category, or path
- **AI-ready by design** — a public `registry.json` (every component with full source) and `llms.txt`, regenerated automatically on every build
- **Zero setup to reuse** — copy one file, paste it into your project, import it
- **Style Library** — every dissected site also lands as a style entry at [/styles](https://ui-component-vault.vercel.app/styles): category, typography, and a copyable HEX/RGB color palette (36 styles so far). Ten of them are original, not dissected: Strata, Rasi, Kuning, Trayek, Teleteks, Radas, Tangga, Mistar, Gunting and Kristik. Their pages live in `src/specimens/`, and each card shows a picture of its page from `public/stills/style-*.webp`, so take that picture again when a page changes

## Quick start

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

Requires Node.js 20+ and npm.

## Catalog

287 components across 38 categories. The dashboard reads `registry.json` as its single source of truth, so this table always mirrors it.

| Component | Category | Description | Path |
| --- | --- | --- | --- |
| Hero Simple | Hero | Single-column hero with headline, subheadline, two CTAs and a short proof row. | `components/hero/hero-simple.tsx` |
| Navbar Simple | Navbar | Responsive navbar with logo, nav links, CTA and mobile menu. | `components/navbar/navbar-simple.tsx` |
| Ecommerce Catalog | Catalog | Body-care catalog with format / scent / price / stock filters, sorting and product cards. | `components/catalog/ecommerce-catalog.tsx` |
| Ecommerce Navbar | Catalog | Store navbar with centered pill nav, active state and bag button. | `components/catalog/ecommerce-navbar.tsx` |
| Ecommerce Hero | Catalog | Catalog hero with breadcrumb, giant title, subheading and featured product card. | `components/catalog/ecommerce-hero.tsx` |
| Ecommerce Filter Sidebar | Catalog | Filter sidebar with counted Format / Scent chips and a price meter. | `components/catalog/ecommerce-filter-sidebar.tsx` |
| Ecommerce Product Card | Catalog | Single product card with image area, name, attributes, price and add-to-bag. | `components/catalog/ecommerce-product-card.tsx` |
| Ecommerce Sort Toolbar | Catalog | Sorting toolbar with product count and Featured / price / name sort. | `components/catalog/ecommerce-sort-toolbar.tsx` |
| Portfolio Navbar | Portfolio | Sticky portfolio navbar with lowercase wordmark and hover-underlined links. | `components/portfolio/portfolio-navbar.tsx` |
| Portfolio Hero | Portfolio | Full-viewport hero with a giant two-line blue name and mono kicker. | `components/portfolio/portfolio-hero.tsx` |
| Portfolio Intro | Portfolio | About intro with numbered eyebrow, two-tone display paragraph and meta. | `components/portfolio/portfolio-intro.tsx` |
| Portfolio Featured | Portfolio | Featured-projects section with big title and three project cards. | `components/portfolio/portfolio-featured.tsx` |
| Portfolio Work Grid | Portfolio | Editorial project list with hairline-separated rows. | `components/portfolio/portfolio-work-grid.tsx` |
| Portfolio Project Detail | Portfolio | Single case-study page with back link, big title and meta row. | `components/portfolio/portfolio-project-detail.tsx` |
| Portfolio Process | Portfolio | "The process" section with five numbered steps. | `components/portfolio/portfolio-process.tsx` |
| Portfolio Outro | Portfolio | "Let's talk" closing with repeating marquee and big circular CTA. | `components/portfolio/portfolio-outro.tsx` |
| Portfolio Footer | Portfolio | Dark footer with giant email, back-to-top link and socials. | `components/portfolio/portfolio-footer.tsx` |
| Portfolio Contact Form | Portfolio | Sentence-builder contact form. | `components/portfolio/portfolio-contact-form.tsx` |
| Portfolio About | Portfolio | About section with mono label, big "About me." title, focus chips and two paragraphs. | `components/portfolio/portfolio-about.tsx` |
| Agats Hero | Hero | Bold green agency hero with giant headline, rotating word and overlay menu. | `components/agats/agats-hero.tsx` |
| Agats Services Accordion | Accordion | Services accordion with giant titles, rotating Plus icon and item grid. | `components/agats/agats-services-accordion.tsx` |
| Agats Featured Work | Portfolio | Expandable giant client list with placeholder visuals and a spiral statement. | `components/agats/agats-featured-work.tsx` |
| Magugu Product Card | Magugu | Luxury product card with a hover carousel, square dots, serif name and price. | `components/magugu/magugu-product-card.tsx` |
| Magugu Editorial Mosaic | Magugu | Uneven 12-column mosaic of four full-bleed color tiles with serif titles and underlined CTAs. | `components/magugu/magugu-editorial-mosaic.tsx` |
| Magugu Campaign Banner | Magugu | Full-width red campaign banner with a giant serif title, two underlined CTAs and a dark film placeholder. | `components/magugu/magugu-campaign-banner.tsx` |
| Portfolio Selected Work | Portfolio | Dark selected-work list with hover-following floating previews. | `components/portfolio/portfolio-selected-work.tsx` |
| Portfolio Services Process | Portfolio | Light services grid with top-border cards and a six-step process. | `components/portfolio/portfolio-services-process.tsx` |
| SJS Prime Cuts | Portfolio | Filterable work table with dimming type filters and a cursor-following poster preview on hover. | `components/portfolio/sjs-prime-cuts.tsx` |
| SJS Deep Dives | Portfolio | Horizontal case-study carousel with black square panels, poster placeholders and circular arrows. | `components/portfolio/sjs-deep-dives.tsx` |
| 6G Studio Navbar | Navbar | Fixed top bar with mix-blend difference, live Paris / Seoul clocks, nav links, sound toggle and mobile menu. | `components/6g-studio/6g-studio-navbar.tsx` |
| 6G Studio Hero | Hero | Black full-viewport hero with a placeholder visual, giant Eurostile headline with a pink accent word, and a bottom bar with location, scroll hint and year. | `components/6g-studio/6g-studio-hero.tsx` |
| 6G Studio Works List | 6G Studio | Giant uppercase Eurostile work list with category filters, grey rows that turn black on hover, and an on-pink state when a row is selected. | `components/6g-studio/6g-studio-works-list.tsx` |
| 6G Studio Clients | 6G Studio | Overlapping client wordmark strip and the full list of 44 client names. | `components/6g-studio/6g-studio-clients.tsx` |
| 6G Studio About | 6G Studio | About section with a big title, two-column bio, eight hairline services and languages. | `components/6g-studio/6g-studio-about.tsx` |
| 6G Studio Footer | Footer | Black footer with a giant email that turns pink on hover, a WhatsApp button, socials and a Paris / Seoul worlds-switch. | `components/6g-studio/6g-studio-footer.tsx` |
| 6G Studio Lightbox | 6G Studio | Project detail modal with a tinted media column, big title, dt/dd meta, description and glass close / prev / next buttons. | `components/6g-studio/6g-studio-lightbox.tsx` |
| Orange Panda Navbar | Navbar | Orange Panda navbar with a grey logo tile, nav links, Contact button, and a letter-animated Menu button opening a fullscreen overlay menu. | `components/orangepanda/orangepanda-navbar.tsx` |
| Orange Panda Hero | Hero | Full-viewport Orange Panda hero with a "Flat becomes magic" headline, a mouse-tilt lenticular card tile, and a giant clipped "Orange Panda" wordmark. | `components/orangepanda/orangepanda-hero.tsx` |
| Orange Panda Clients | Orange Panda | Black interactive Europe map with 15 clickable city markers and destination previews. | `components/orangepanda/orangepanda-clients.tsx` |
| Orange Panda Collections | Orange Panda | Alternating collection cards with a light 3D hover tilt and a dashed escape slot. | `components/orangepanda/orangepanda-collections.tsx` |
| Orange Panda Projects | Orange Panda | Two draggable horizontal marquee rows of lenticular project tiles. | `components/orangepanda/orangepanda-projects.tsx` |
| Orange Panda About | Orange Panda | White about section with a two-line heading, founders bio, and a portrait media tile placeholder. | `components/orangepanda/orangepanda-about.tsx` |
| Orange Panda Formats | Orange Panda | Dark section with five numbered format tabs and a shop-counter visual that changes with the active format. | `components/orangepanda/orangepanda-formats.tsx` |
| Orange Panda Venues | Orange Panda | Venue directory with a rolling count, type and country filters, venue cards, and pagination. | `components/orangepanda/orangepanda-venues.tsx` |
| Orange Panda CTA | Orange Panda | Centered white contact section with a 48px headline, two small lines, a black Start a Project button, and an email link. | `components/orangepanda/orangepanda-cta.tsx` |
| Orange Panda Footer | Footer | White footer with brand, five link columns (Follow Us, Location, Contacts, Legal, For retailers), copyright, and site credit. | `components/orangepanda/orangepanda-footer.tsx` |
| MentalEdge Hero | Hero | Sticky indigo hero card with parallax mountain layers, rotating eyebrow phrases, giant 'matters.' title, and a spinning 'learn more' badge. | `components/mentaledge/mentaledge-hero.tsx` |
| MentalEdge Navbar | Navbar | Floating pill navbar with serif + script wordmark, center links, script 'Get in touch' CTA, 13 color themes, and a midnight mobile menu drawer. | `components/mentaledge/mentaledge-navbar.tsx` |

| Fine Acts Intro Loader | Loader | Full-screen black intro loader with giant falling letters and replay button. | `components/fineacts/fineacts-intro-loader.tsx` |

| Fine Acts Navbar | Navbar | Black top bar with spread uppercase links and mobile hamburger menu. | `components/fineacts/fineacts-navbar.tsx` |

| Fine Acts Hero | Hero | Black hero with giant three-line title and rotating italic script phrase. | `components/fineacts/fineacts-hero.tsx` |

| Fine Acts Work | Portfolio | Black work index with giant heading, project list and changing media panel. | `components/fineacts/fineacts-work.tsx` |

| Fine Acts Services | Services | White services section with narrow intro column and large phrase list. | `components/fineacts/fineacts-services.tsx` |

| Fine Acts Stats | Stats | Pink stats section with clickable categories and giant number. | `components/fineacts/fineacts-stats.tsx` |

| Fine Acts Journal | Journal | Grey journal section with cropped giant heading and tabbed article. | `components/fineacts/fineacts-journal.tsx` |

| Fine Acts Partners | Partners | Black partners section with cropped grey heading and logo grid. | `components/fineacts/fineacts-partners.tsx` |

| Fine Acts Spin Wheels | Interactive | Yellow spin section with two overlapping wheels and center spin button. | `components/fineacts/fineacts-spin-wheels.tsx` |

| Fine Acts Newsletter | Newsletter | Light blue newsletter with big title, yellow blob and underline email form. | `components/fineacts/fineacts-newsletter.tsx` |

| Fine Acts Footer | Footer | White footer with giant rotated letters and two link columns. | `components/fineacts/fineacts-footer.tsx` |

| Ethiack Navbar | Ethiack | Dark file-tab chrome with console panel and floating mint pill navigation. | `components/ethiack/ethiack-navbar.tsx` |

| Ethiack Hero | Ethiack | Dark pixel-grid hero with neon title, red labels, and a floating test card. | `components/ethiack/ethiack-hero.tsx` |

| Ethiack Logo Strip | Ethiack | Dark marquee strip of placeholder wordmarks that pauses on hover. | `components/ethiack/ethiack-logo-strip.tsx` |

| Ethiack Intro Newsletter | Ethiack | Mint two-column intro statement with an email capture form. | `components/ethiack/ethiack-intro-newsletter.tsx` |

| Ethiack Issue | Ethiack | Framed dark panel rotating giant pixel phrases with a red accent word. | `components/ethiack/ethiack-issue.tsx` |

| Ethiack Solution | Ethiack | Minimal dark statement section with neon highlighted words. | `components/ethiack/ethiack-solution.tsx` |

| Ethiack Hackian | Ethiack | Mint grid section with giant display words and a pixel robot placeholder. | `components/ethiack/ethiack-hackian.tsx` |

| Ethiack Stats | Ethiack | Dark asymmetric bento grid of five stat cards in white, dark, and green. | `components/ethiack/ethiack-stats.tsx` |

| Ethiack See Panel | Ethiack | Maroon rounded panel with giant SEE code and three feature columns. | `components/ethiack/ethiack-see-panel.tsx` |

| Ethiack Test Panel | Ethiack | Purple rounded panel with giant TEST code and three feature columns. | `components/ethiack/ethiack-test-panel.tsx` |

| Ethiack Act Panel | Ethiack | Dark green rounded panel with giant ACT code and three feature columns. | `components/ethiack/ethiack-act-panel.tsx` |

| Ethiack Platform | Ethiack | Black scanline section with a large div-built laptop dashboard mockup. | `components/ethiack/ethiack-platform.tsx` |

| Ethiack Use Cases | Ethiack | Dark grid of six use-case cards that turn purple and reveal text. | `components/ethiack/ethiack-use-cases.tsx` |

| Ethiack Impact | Ethiack | Customer tabs with a case card and two stacked percentage stat cards. | `components/ethiack/ethiack-impact.tsx` |

| Ethiack CTA | Ethiack | Centered uppercase call to action over faint terminal text lines. | `components/ethiack/ethiack-cta.tsx` |

| Ethiack Footer | Ethiack | Neon footer with a giant pixel word, badge, socials, and legal row. | `components/ethiack/ethiack-footer.tsx` |

| Content Architecture Loader | Content Architecture | Split cream and charcoal loader with a rotating monospace text spiral and a dotted progress pill. | `components/content-architecture/contentarch-loader.tsx` |

| Content Architecture Navbar | Content Architecture | Floating dark dotted pill navbar with mono links, an orange pricing dot, and a scrolling promo marquee strip. | `components/content-architecture/contentarch-navbar.tsx` |

| Content Architecture Hero | Content Architecture | Split hero with a giant two-line headline on cream and a rotating monospace text spiral on charcoal. | `components/content-architecture/contentarch-hero.tsx` |

| Content Architecture Cost | Content Architecture | Cream cost section with an animated giant hour counter beside a dotted monospace receipt table grouped by day. | `components/content-architecture/contentarch-cost.tsx` |

| Content Architecture Features | Content Architecture | Charcoal feature index of ten numbered mono items with zig-zag indentation, expandable details, and a minimap. | `components/content-architecture/contentarch-features.tsx` |

| Content Architecture Repo | Content Architecture | IDE-style repository panel with edition tabs, a mono file explorer, markdown editor, minimap, and toggleable terminal. | `components/content-architecture/contentarch-repo.tsx` |

| Content Architecture Showcase | Content Architecture | Two-column grid of six projects with monochrome ASCII dither thumbnails and mono captions. | `components/content-architecture/contentarch-showcase.tsx` |

| Content Architecture Testimonials | Content Architecture | Testimonial slider with a large charcoal dotted card, next-card peek, and mono prev/next controls. | `components/content-architecture/contentarch-testimonials.tsx` |

| Content Architecture Pricing | Content Architecture | Ticket-style pricing card with giant price, edition toggle, feature checklist, and ASCII building illustration. | `components/content-architecture/contentarch-pricing.tsx` |

| Content Architecture FAQ | Content Architecture | Charcoal two-column FAQ with a sticky headline and an eight-question hairline mono accordion. | `components/content-architecture/contentarch-faq.tsx` |

| Content Architecture CTA | Content Architecture | Airy centered closing section with a small charcoal text spiral, big headline, and one black button. | `components/content-architecture/contentarch-cta.tsx` |

| Content Architecture Footer | Content Architecture | Cream footer with diagonal logo mark, newsletter form, Resources and Legal columns, and a mono bottom bar. | `components/content-architecture/contentarch-footer.tsx` |
| Dwell Navbar | Dwell | Olive bar with small serif wordmark, mono uppercase links and a round menu button opening giant serif menu rows. | `components/dwell/dwell-navbar.tsx` |
| Dwell Hero | Dwell | Full-bleed olive landscape gradient inside a sky-bordered inset frame, giant lowercase serif words scattered around a centred video card. | `components/dwell/dwell-hero.tsx` |
| Dwell Intro | Dwell | Chalk statement section: giant serif lead, struck-through rent and buy, then the third-way question and meet Dwell. | `components/dwell/dwell-intro.tsx` |
| Dwell Pillars | Dwell | Three numbered promise panels; the active one turns dark olive with sky numbering while the rest stay stone. | `components/dwell/dwell-pillars.tsx` |
| Dwell Comparison | Dwell | Night-olive comparison with a year 5/7/10 pill toggle driving sky versus moss wealth bars. | `components/dwell/dwell-comparison.tsx` |
| Dwell Register | Dwell | Sky-blue register section with serif interest tabs, pill inputs and a dark thank-you panel after submit. | `components/dwell/dwell-register.tsx` |
| Dwell FAQ | Dwell | Chalk FAQ list of giant serif questions; the open one reveals a dark olive answer panel with video label. | `components/dwell/dwell-faq.tsx` |
| Dwell Footer | Dwell | Night-olive footer with giant sky serif headline, mono link grid, live Melbourne clock and legal row. | `components/dwell/dwell-footer.tsx` |
| Koèsia Navbar | Koèsia | Ivory bar with lowercase wordmark, mono uppercase links, language switch and outlined catalogue pill. | `components/koesia/koesia-navbar.tsx` |
| Koèsia Hero | Koèsia | Ivory hero with a segmented cocoa ring sofa centred above a giant lowercase headline and dark pill CTA. | `components/koesia/koesia-hero.tsx` |
| Koèsia Collections | Koèsia | Collection finder with giant grey wordmark behind a ring sofa, side miniatures and a bordered name strip. | `components/koesia/koesia-collections.tsx` |
| Koèsia Essence | Koèsia | Essence statement with giant lowercase lead, Forma Comfort Emozione words and material paragraphs. | `components/koesia/koesia-essence.tsx` |
| Koèsia Featured | Koèsia | Four numbered collection rows with giant names, English taglines and segmented sofa visuals. | `components/koesia/koesia-featured.tsx` |
| Koèsia Manifesto | Koèsia | Dark cocoa manifesto with giant two-phrase headline, sand accent phrase and ivory pill CTA. | `components/koesia/koesia-manifesto.tsx` |
| Koèsia Contact | Koèsia | Dialogue contact section with lowercase headline left and underline form fields right, dark success panel. | `components/koesia/koesia-contact.tsx` |
| Koèsia Footer | Koèsia | Ink footer with address, mono links, Instagram pill and a giant ivory lowercase wordmark. | `components/koesia/koesia-footer.tsx` |
| Slate Navbar | Slate | Offwhite bar with green slash logo, centred grey pill nav, log in and dark Start for free pill. | `components/slate/slate-navbar.tsx` |
| Slate Hero | Slate | Offwhite hero with forest headline, three vertical media cards and a floating on-brand prompt pill. | `components/slate/slate-hero.tsx` |
| Slate Trusted | Slate | Trusted-by statement over a hairline grid of twelve placeholder brand names. | `components/slate/slate-trusted.tsx` |
| Slate Showcase | Slate | Interactive product showcase: seven-product list left, colour-changing panel right. | `components/slate/slate-showcase.tsx` |
| Slate Statement | Slate | Forest statement with stacked giant One home for all things social lines in sky and lime. | `components/slate/slate-statement.tsx` |
| Slate Testimonials | Slate | Daily-workflow headline over a grid of six quote cards with green stars and initial avatars. | `components/slate/slate-testimonials.tsx` |
| Slate Solutions | Slate | Five giant solution rows that fill with palette colours on hover, with rotating arrows. | `components/slate/slate-solutions.tsx` |
| Slate Products | Slate | Everything-in-one-place headline over seven product cards plus a lime filler cell. | `components/slate/slate-products.tsx` |
| Slate CTA | Slate | Lime-to-green closing section with giant forest headline and dark Start for free pill. | `components/slate/slate-cta.tsx` |
| Slate Footer | Slate | Forest footer with logo, tagline, five link columns and a legal bottom bar. | `components/slate/slate-footer.tsx` |
| Baseline Navbar | Baseline | Light bar with two-line wordmark and black redaction bars, partner label, stacked vertical nav and Let's Talk link. | `components/baseline/baseline-navbar.tsx` |
| Baseline Hero | Baseline | Hairline grid hero: square black and grey CTAs with small copy left, giant grey-to-black headline and black glitch panel right, serif stats below. | `components/baseline/baseline-hero.tsx` |
| Baseline Manifesto | Baseline | Dark section with a large word-by-word statement in graded white opacity and serif italic accents. | `components/baseline/baseline-manifesto.tsx` |
| Baseline Cases | Baseline | Three case-study rows with mono service tags, abstract black-grey visuals and serif result metrics, hover to activate. | `components/baseline/baseline-cases.tsx` |
| Baseline Clients | Baseline | Brands-we-worked-with hairline name grid with serif 1M+ and $100M+ proof stats. | `components/baseline/baseline-clients.tsx` |
| Baseline About | Baseline | White about section with giant 75+ brands statement and three quote cards. | `components/baseline/baseline-about.tsx` |
| Baseline Process | Baseline | Three steps process with numbered rows, durations and The words / The look / The rules sub-blocks. | `components/baseline/baseline-process.tsx` |
| Baseline FAQ | Baseline | FAQ with category tabs (General, Scope, Pricing, Progress, Timelines, Legal) and an accordion. | `components/baseline/baseline-faq.tsx` |
| Baseline Footer | Baseline | Closing CTA over a near-black footer with mono link columns, philosophy paragraph and redaction-bar wordmark. | `components/baseline/baseline-footer.tsx` |
| Bushkoppies Loader | Bushkoppies | Ink loading screen with giant condensed counter, Sports is culture line and flare progress bar. | `components/bushkoppies/bushkoppies-loader.tsx` |
| Bushkoppies Navbar | Bushkoppies | Broadcast bar with condensed wordmark, centred uppercase nav and pulsing ON AIR indicator. | `components/bushkoppies/bushkoppies-navbar.tsx` |
| Bushkoppies Hero | Bushkoppies | Live-broadcast hero: giant condensed cream headline right, Now showing block with progress left, Sound off pill. | `components/bushkoppies/bushkoppies-hero.tsx` |
| Bushkoppies Ticker | Bushkoppies | Ink ticker bar with orange LIVE block, scrolling client marquee with gold triangles and live SAST clock. | `components/bushkoppies/bushkoppies-ticker.tsx` |
| Bushkoppies Belief | Bushkoppies | (01) The belief manifesto with giant condensed headline and flare accents on cream. | `components/bushkoppies/bushkoppies-belief.tsx` |
| Bushkoppies Fixtures | Bushkoppies | (02) Highlights fixtures table: No. Client Project Discipline rows with hover preview panel. | `components/bushkoppies/bushkoppies-fixtures.tsx` |
| Bushkoppies Lens | Bushkoppies | (03) The lens: four numbered print-style project cards with Live/Campaign/Design/Film labels. | `components/bushkoppies/bushkoppies-lens.tsx` |
| Bushkoppies Lineup | Bushkoppies | (04) Services The line-up: six football positions mapped to agency services, interactive rows. | `components/bushkoppies/bushkoppies-lineup.tsx` |
| Bushkoppies Clients | Bushkoppies | (05) Played with: giant condensed placeholder brand names grid with flare hover. | `components/bushkoppies/bushkoppies-clients.tsx` |
| Bushkoppies Wall | Bushkoppies | (06) The wall closing section: Proof is in the play headline over a draggable tile wall. | `components/bushkoppies/bushkoppies-wall.tsx` |
| Autopilot Preloader | Autopilot | Black preloader with circular logo, giant 0 to 100 counter and thin progress bar. | `components/autopilot/autopilot-preloader.tsx` |
| Autopilot Navbar | Autopilot | Black bar with circular logo, Menu pill, illustrative note and white Launch a Fund pill; full menu overlay. | `components/autopilot/autopilot-navbar.tsx` |
| Autopilot Hero | Autopilot | Black hero: ticker chips and headline left, tilted glass chart cards centre, giant Autopilot wordmark bottom left. | `components/autopilot/autopilot-hero.tsx` |
| Autopilot Steps | Autopilot | Launch steps 01-03 interactive tabs beside a CSS phone mockup with stock allocations. | `components/autopilot/autopilot-steps.tsx` |
| Autopilot Takeoff | Autopilot | It's your time to take off comparison: 10 years $56M versus $1B in under a year, CSS bars. | `components/autopilot/autopilot-takeoff.tsx` |
| Autopilot Stories | Autopilot | Pilot Stories carousel with AUM, subscribers and piloting-since stats per card. | `components/autopilot/autopilot-stories.tsx` |
| Autopilot Stats | Autopilot | Three giant totals: $12.4B connected, $8.9M payouts, $2B invested. | `components/autopilot/autopilot-stats.tsx` |
| Autopilot Hall of Fame | Autopilot | Investing Legends name rows with hover states and Hall of Fame link. | `components/autopilot/autopilot-halloffame.tsx` |
| Autopilot FAQ | Autopilot | Most Asked Questions accordion, showing 5 out of 20 items. | `components/autopilot/autopilot-faq.tsx` |
| Autopilot Footer | Autopilot | Tap-to-launch CTA over black footer with link columns, giant wordmark and legal bar. | `components/autopilot/autopilot-footer.tsx` |
| Vibe2Vibe Loader | Vibe2Vibe | Dark studio loader with Accendo lo studio line, lime progress bar and credit. | `components/vibe2vibe/vibe2vibe-loader.tsx` |
| Vibe2Vibe Navbar | Vibe2Vibe | OS title bar plus floating glass dock of six colourful room icons with labels. | `components/vibe2vibe/vibe2vibe-navbar.tsx` |
| Vibe2Vibe Room | Vibe2Vibe | OS window framing a poster-collage bedroom: desk with speakers and laptop, bed, CRT and colourful dock. | `components/vibe2vibe/vibe2vibe-room.tsx` |
| Vibe2Vibe Desk | Vibe2Vibe | Scrivania sampler: 4x4 glowing pads, waveform bars and Spotify track card. | `components/vibe2vibe/vibe2vibe-desk.tsx` |
| Vibe2Vibe Race | Vibe2Vibe | CRT race minigame screen with scanlines, perspective road, HUD and leaderboard. | `components/vibe2vibe/vibe2vibe-race.tsx` |
| Vibe2Vibe OS | Vibe2Vibe | Desktop OS emulation: blue gradient, icons, open window with traffic lights and taskbar clock. | `components/vibe2vibe/vibe2vibe-os.tsx` |
| Vibe2Vibe Graffiti | Vibe2Vibe | Muro poster wall with red graffiti, spray colour picker and clickable tags. | `components/vibe2vibe/vibe2vibe-graffiti.tsx` |
| Vibe2Vibe Basket | Vibe2Vibe | Canestro hoop minigame on the poster wall with score and streak. | `components/vibe2vibe/vibe2vibe-basket.tsx` |
| Vibe2Vibe Footer | Vibe2Vibe | Dark closing block with pixel wordmark, room list, credit and mini dock. | `components/vibe2vibe/vibe2vibe-footer.tsx` |
| Loopsii Loader | Loopsii | Dark intro loader with an animated 000–100% counter, lime progress bar and cycling workflow words. | `components/loopsii/loopsii-loader.tsx` |
| Loopsii Navbar | Loopsii | Floating pill navbar with lime logo tile, Why/Features/Pricing links, lime sign-up pill and mobile menu. | `components/loopsii/loopsii-navbar.tsx` |
| Loopsii Hero | Loopsii | Centred hero with rotating lime-highlighted word, CTA, tilted feature chips and a dashboard mockup. | `components/loopsii/loopsii-hero.tsx` |
| Loopsii Intro | Loopsii | "What is Loopsii" split section with clickable project-loop diagram of six pastel step nodes. | `components/loopsii/loopsii-intro.tsx` |
| Loopsii Pain Points | Loopsii | Scattered tilted sticky notes of freelancer pain points around an ink centre mark, tap to clear. | `components/loopsii/loopsii-pain.tsx` |
| Loopsii Dashboard | Loopsii | Dark section with a full app-window mockup: sidebar, scope, feedback, money and invoice panels. | `components/loopsii/loopsii-dashboard.tsx` |
| Loopsii Cost Comparison | Loopsii | "Your workflow shouldn't cost this much" — six-tool $948/yr stack versus one lime $120/yr card. | `components/loopsii/loopsii-cost.tsx` |
| Loopsii Features Carousel | Loopsii | Interactive 1/6–6/6 feature carousel, each slide pairing copy and checklist with a mini UI mock. | `components/loopsii/loopsii-features.tsx` |
| Loopsii What's Included | Loopsii | Four project-stage cards (Negotiation, Working, Closure, Planning) with icon feature grids. | `components/loopsii/loopsii-included.tsx` |
| Loopsii Testimonials | Loopsii | Dark testimonial carousel 1/5 with oversized quote card, star row and numbered selectors. | `components/loopsii/loopsii-testimonials.tsx` |
| Loopsii Pricing | Loopsii | "One Plan. Everything included." with Monthly/Yearly toggle, $12/$10 pricing and included list. | `components/loopsii/loopsii-pricing.tsx` |
| Loopsii Roadmap | Loopsii | "No fake launch dates" LOOP 01–04 roadmap cards, Live in ink, Up Next in paper, with progress track. | `components/loopsii/loopsii-roadmap.tsx` |
| Loopsii FAQ | Loopsii | "Good questions, straight answers." numbered accordion with sticky intro column. | `components/loopsii/loopsii-faq.tsx` |
| Loopsii Footer | Loopsii | Closing CTA with email capture, lime "Shipped weekly" strip, link columns and legal row. | `components/loopsii/loopsii-footer.tsx` |
| Norry Navbar | Norry | Cream agency header with dropdown expertise menu, red contact pill and mobile menu. | `components/norry/norry-navbar.tsx` |
| Norry Hero | Norry | Giant grotesk agency headline with serif italic accents, partner badges and gradient showreel panel. | `components/norry/norry-hero.tsx` |
| Norry Projects | Norry | Client testimonial card grid with gradient headers, engagement stats and carousel controls. | `components/norry/norry-projects.tsx` |
| Norry Team | Norry | Oxblood rounded band with passionate-team headline, selectable role chips and Think Build Run steps. | `components/norry/norry-team.tsx` |
| Norry Services | Norry | Interactive expertise rows paired with a sticky gradient preview card and checklist. | `components/norry/norry-services.tsx` |
| Norry FAQ | Norry | Two-column FAQ accordion with sticky intro, booking card and six pre-project questions. | `components/norry/norry-faq.tsx` |
| Norry CTA | Norry | Red-to-oxblood closing band aligning brand with growth, with appointment button and proof row. | `components/norry/norry-cta.tsx` |
| Norry Footer | Norry | Near-black footer with giant wordmark, showreel button, link columns, newsletter and legal bar. | `components/norry/norry-footer.tsx` |
| Avelion Loader | Avelion | Dark loading screen with gold droplet ring, percentage counter and progress hairline. | `components/avelion/avelion-loader.tsx` |
| Avelion Navbar | Avelion | Floating pill navigation with gold logo pill, centre menu pill and gold talk button. | `components/avelion/avelion-navbar.tsx` |
| Avelion Hero | Avelion | Gold particle droplet with orbit rings beside a giant droplet headline on near-black. | `components/avelion/avelion-hero.tsx` |
| Avelion Sequence | Avelion | Chapter 02 science-to-daily-use statement with four selectable process steps. | `components/avelion/avelion-sequence.tsx` |
| Avelion Format | Avelion | Chapter 03 bottle format with 30 ml, 1 ml and servings stat grid. | `components/avelion/avelion-format.tsx` |
| Avelion Collections | Avelion | Chapter 04 four orbiting collection cards with selectable orbit marks. | `components/avelion/avelion-collections.tsx` |
| Avelion Swiss | Avelion | Chapter 05 Swiss-made light statement with oversized serif watermark. | `components/avelion/avelion-swiss.tsx` |
| Avelion Origin | Avelion | Chapter 06 three-line origin statement with hover emphasis. | `components/avelion/avelion-origin.tsx` |
| Avelion Liquid | Avelion | Chapter 07 turns-liquid centrepiece with selectable droplet scale. | `components/avelion/avelion-liquid.tsx` |
| Avelion Your Drop | Avelion | Chapter 08 closing call with path selector and labelled bottle visual. | `components/avelion/avelion-your-drop.tsx` |
| Avelion Ticker | Avelion | Gold claims marquee band with pause control. | `components/avelion/avelion-ticker.tsx` |
| Avelion Different | Avelion | Why-different numbered feature grid on paper with dark active cell. | `components/avelion/avelion-different.tsx` |
| Avelion Paths | Avelion | Three daily-system path cards with serif names and product codes. | `components/avelion/avelion-paths.tsx` |
| Avelion Story | Avelion | Editorial story column with drop cap, gold visual and proof chips. | `components/avelion/avelion-story.tsx` |
| Avelion Connect | Avelion | Partner conversation closing call with gold email pill. | `components/avelion/avelion-connect.tsx` |
| Avelion Footer | Avelion | Dark footer with serif tagline, explore links and find-us column. | `components/avelion/avelion-footer.tsx` |
| Rove Navbar | Rove | Violet header with italic wordmark, pill links and cream menu button opening a giant menu. | `components/rove/rove-navbar.tsx` |
| Rove Hero | Rove | Violet hero with giant beyond headline, switchable work/play word and play-reel pill. | `components/rove/rove-hero.tsx` |
| Rove Work | Rove | Featured work grid of six saturated colour-block project cards. | `components/rove/rove-work.tsx` |
| Rove Purpose | Rove | Deep-violet roving-with-purpose statement with belief pills. | `components/rove/rove-purpose.tsx` |
| Rove Services | Rove | Services and capabilities accordion with colour-coded rows and tag chips. | `components/rove/rove-services.tsx` |
| Rove Partners | Rove | Partner logo wall and testimonial switcher on violet. | `components/rove/rove-partners.tsx` |
| Rove People | Rove | Pink just-good-people manifesto with playful shape accents. | `components/rove/rove-people.tsx` |
| Rove CTA | Rove | Blue ready-to-rove closing call with giant headline and talk button. | `components/rove/rove-cta.tsx` |
| Rove Footer | Rove | Deep-violet footer with giant italic wordmark and newsletter pill. | `components/rove/rove-footer.tsx` |
| Loket Seat Map | Loket | Boat cabin seat picker that turns from upright to sideways with its container, assigns seats per passenger and finds seats together. | `components/loket/loket-seat-map.tsx` |
| Loket Fare Calendar | Loket | Departure and return calendar with the fare on every day, lowest fare underlined and a cheaper-day suggestion. | `components/loket/loket-fare-calendar.tsx` |
| Loket Route Picker | Loket | From and to picker with a clickable sea chart that draws the quickest route and names the stops. | `components/loket/loket-route-picker.tsx` |
| Loket Departures | Loket | Live sailing board with the next boat as a giant headline, plus late, cancelled, empty, loading and error states. | `components/loket/loket-departures.tsx` |
| Loket Baggage | Loket | Baggage weigher where a ship sinks as weight is added and the load line meets the water at the free allowance. | `components/loket/loket-baggage.tsx` |
| Loket Boarding Pass | Loket | Group boarding pass on coloured sheets with a real Code 39 barcode, enlarge view and calendar file. | `components/loket/loket-boarding-pass.tsx` |
| Loket Passengers | Loket | Passenger counter that draws the travelling party, carries infants in arms and explains every limit in words. | `components/loket/loket-passengers.tsx` |
| Loket Payment | Loket | Virtual account payment slip with live deadline, steps per channel, expired state and an inked PAID stamp. | `components/loket/loket-payment.tsx` |
| Loket Sea Chart | Loket | Wave height chart with a vessel limit, a scrubber, and a verdict for every sailing. | `components/loket/loket-sea-chart.tsx` |
| Loket Queue | Loket | Queue ticket with a giant number, a line of paper slips moving to the counter and a spoken call. | `components/loket/loket-queue.tsx` |
| Sanggar Cloth | Sanggar | Hanging cloth simulated thread by thread in WebGL: grab it, open a clip, turn up the wind. | `components/sanggar/sanggar-cloth.tsx` |
| Sanggar Batik | Sanggar | Real wax-resist batik: draw with wax, dip in dye, watch it crackle, then boil to reveal. | `components/sanggar/sanggar-batik.tsx` |
| Sanggar Clay | Sanggar | Pottery wheel in WebGL: drag the wall, keep the weight, read the volume, save a 3D model. | `components/sanggar/sanggar-clay.tsx` |
| Sanggar Loom | Sanggar | Working weaving draft that computes the cloth from threading, tie-up and treadling, and warns about loose threads. | `components/sanggar/sanggar-loom.tsx` |
| Sanggar Kite | Sanggar | Kite on a physical line with wind, lift, drag and tension; too much wind snaps it. | `components/sanggar/sanggar-kite.tsx` |
| Sanggar Print | Sanggar | Four-plate halftone press on the GPU with plates you can misalign, a loupe and your own photo. | `components/sanggar/sanggar-print.tsx` |
| Sanggar Gamelan | Sanggar | Playable gong cycle with modelled bronze, a sixteen-beat melody ring and seven bars to strike. | `components/sanggar/sanggar-gamelan.tsx` |
| Sanggar Pigment | Sanggar | Paint that mixes like paint: Kubelka-Munk spectra, a dish you stir, and a colour to match. | `components/sanggar/sanggar-pigment.tsx` |
| Sanggar Congklak | Sanggar | Indonesian mancala with 98 shells and an opponent that searches several turns ahead. | `components/sanggar/sanggar-congklak.tsx` |
| Sanggar Wrap | Sanggar | Article text that reflows around an object while you drag it, justified across one to three columns. | `components/sanggar/sanggar-wrap.tsx` |
| Surya Loader | Surya | Black loader with giant SA monogram, status line and acid-green progress bar. | `components/surya/surya-loader.tsx` |
| Surya Navbar | Surya | Black header with wordmark, info sentence, nav labels and giant mobile menu. | `components/surya/surya-navbar.tsx` |
| Surya Hero | Surya | Black hero with full-width giant name, info/nav row and centred portrait statement. | `components/surya/surya-hero.tsx` |
| Surya Awards | Surya | Recognition panel with giant counts, award rows and availability date. | `components/surya/surya-awards.tsx` |
| Surya Projects | Surya | White project index with giant heading and fifteen hoverable rows. | `components/surya/surya-projects.tsx` |
| Surya Footer | Surya | Acid-green footer with nav, socials, copy-email and giant name. | `components/surya/surya-footer.tsx` |
| UZU Navbar | UZU | Pale header with black UZU block, INDEX pill and giant index menu. | `components/uzu/uzu-navbar.tsx` |
| UZU Hero | UZU | Vortex-ring hero with INDEX pill, date rail, work list and serif statement. | `components/uzu/uzu-hero.tsx` |
| UZU Intro | UZU | Archive intro with giant serif statement and bilingual columns. | `components/uzu/uzu-intro.tsx` |
| UZU Services | UZU | Black discipline index with eight expandable service groups. | `components/uzu/uzu-services.tsx` |
| UZU Company | UZU | Company profile table with giant name and copy-email row. | `components/uzu/uzu-company.tsx` |
| UZU Strength | UZU | Production-strength switcher with giant titles and bilingual detail. | `components/uzu/uzu-strength.tsx` |
| UZU Footer | UZU | Black footer with index nav, serif tagline, vortex ring and giant UZU. | `components/uzu/uzu-footer.tsx` |
| Oui Will Navbar | Oui Will | Black header with lowercase wordmark, centred links and Start Something CTA. | `components/ouiwill/ouiwill-navbar.tsx` |
| Oui Will Hero | Oui Will | Arched tunnel hero with floating ring, centred headline and showreel button. | `components/ouiwill/ouiwill-hero.tsx` |
| Oui Will Intro | Oui Will | Pale about statement with mono label, awards note and three big stats. | `components/ouiwill/ouiwill-intro.tsx` |
| Oui Will Work | Oui Will | Selected-work index with sticky colour panel and hoverable project rows. | `components/ouiwill/ouiwill-work.tsx` |
| Oui Will Testimonials | Oui Will | Centred serif quote carousel with counter, dots and round arrows. | `components/ouiwill/ouiwill-testimonials.tsx` |
| Oui Will Locations | Oui Will | Two studio city cards that invert on hover with local-time labels. | `components/ouiwill/ouiwill-locations.tsx` |
| Oui Will Footer | Oui Will | Black footer with giant CTA headline, copy-email row and wordmark. | `components/ouiwill/ouiwill-footer.tsx` |
| Niice Navbar | Niice | Dark header with wordmark, stacked specialty links, contact and menu block. | `components/niice/niice-navbar.tsx` |
| Niice Hero | Niice | Dark hero with giant Dare to evolve headline and specialty colour rail. | `components/niice/niice-hero.tsx` |
| Niice Intro | Niice | Pale specialty-agency statement with coffee label and evolution link. | `components/niice/niice-intro.tsx` |
| Niice Cases | Niice | Two pixel-edged case cards with giant names and case links. | `components/niice/niice-cases.tsx` |
| Niice Specialties | Niice | Five expandable specialty rows that flood with their pastel colour. | `components/niice/niice-specialties.tsx` |
| Niice About | Niice | Dark about statement with four inverting stat cells. | `components/niice/niice-about.tsx` |
| Niice CTA | Niice | Coral pixel-edged call to action with giant headline and dark button. | `components/niice/niice-cta.tsx` |
| Niice Newsletter | Niice | Pale newsletter signup with underlined email field and subscribe action. | `components/niice/niice-newsletter.tsx` |
| Niice Footer | Niice | Dark footer with contact columns, specialty colour squares and giant wordmark. | `components/niice/niice-footer.tsx` |
| Tegel Button | Tegel | Button that lays tiles as real progress comes in, explains a failure, can be undone, and must be held for anything destructive. | `components/tegel/tegel-button.tsx` |
| Tegel Amount | Tegel | Money field that understands 2,5jt, 750rb and sums with percentages, writes the amount in words, and steps the digit beside the caret. | `components/tegel/tegel-amount.tsx` |
| Tegel Password | Tegel | Password field that splits what you type into weak and strong pieces and estimates how long guessing takes. | `components/tegel/tegel-password.tsx` |
| Tegel One-time Code | Tegel | One-time code field on a single real input: paste a whole message, tap one digit to replace it, watch the tiles turn. | `components/tegel/tegel-code.tsx` |
| Tegel Combobox | Tegel | Multi-select that forgives typos, searches by meaning, and opens in the top layer so nothing can clip it. | `components/tegel/tegel-combobox.tsx` |
| Tegel Date Range | Tegel | Date range field that reads plain words in English and Indonesian and stays in step with a calendar you can drag. | `components/tegel/tegel-date.tsx` |
| Tegel Price Range | Tegel | Price slider where every square is one real product, so you see the result before applying it. | `components/tegel/tegel-range.tsx` |
| Tegel Switch | Tegel | Switch you can tap, drag or flick, whose sliding tile completes a flower when on and slides back if saving fails. | `components/tegel/tegel-switch.tsx` |
| Tegel Photo Upload | Tegel | Photo upload that shrinks pictures in the browser first, recognises duplicates, and shows the weight saved. | `components/tegel/tegel-upload.tsx` |
| Tegel Dialog | Tegel | Dialog that grows out of the row you pressed, returns into it, and names your unsaved changes before closing. | `components/tegel/tegel-dialog.tsx` |
| Tegel Bottom Sheet | Tegel | Bottom sheet with three resting heights that keeps the speed of a flick and hands over between scrolling and dragging. | `components/tegel/tegel-sheet.tsx` |
| Tegel Toast | Tegel | Messages that stack, wait while you read, count repeats, and follow one job from sending to sent or failed. | `components/tegel/tegel-toast.tsx` |
| Tegel Dropdown Menu | Tegel | Dropdown and right-click menu with submenus that forgive diagonal mouse moves and turn into drill-down panels on phones. | `components/tegel/tegel-menu.tsx` |
| Tegel Tooltip Toolbar | Tegel | Toolbar with one shared tooltip that waits once, then glides between tools and shows what each one does. | `components/tegel/tegel-tooltip.tsx` |
| Tegel Tabs | Tegel | Tabs that measure themselves, fold the rest into a menu, can be reordered, and keep each panel as you left it. | `components/tegel/tegel-tabs.tsx` |
| Tegel Accordion | Tegel | Accordion you can search: matching answers open and are marked, and the browser finds text in closed ones too. | `components/tegel/tegel-accordion.tsx` |
| Tegel Command Bar | Tegel | Command bar that finds orders, asks follow-up questions, counts tiles from a room size, and works on the board behind it. | `components/tegel/tegel-command.tsx` |
| Tegel Data Table | Tegel | Table with ten thousand rows that draws only the visible ones, with multi-column sorting, drag selection and typed conditions. | `components/tegel/tegel-table.tsx` |
| Tegel Pagination | Tegel | Pagination with a ruler you drag, steps that get finer as you pull away, and buttons that speed up while held. | `components/tegel/tegel-pagination.tsx` |
| Tegel Skeleton | Tegel | Loading placeholder measured from the real component, so nothing moves when the content arrives. | `components/tegel/tegel-skeleton.tsx` |
| Adam Navbar | Adam Perlis | Centered glass pill header with numbered overlay menu and social chips. | `components/adamperlis/adam-navbar.tsx` |
| Adam Hero | Adam Perlis | Intro headline beside a dominant dark iridescent terminal card with stats. | `components/adamperlis/adam-hero.tsx` |
| Adam Products | Adam Perlis | Numbered product carousel with ten launched and building apps. | `components/adamperlis/adam-products.tsx` |
| Adam Manifesto | Adam Perlis | Full-screen centred statement on personal software with essay link. | `components/adamperlis/adam-manifesto.tsx` |
| Adam Reel | Adam Perlis | Scrolling strip of tinted app panels with mono labels. | `components/adamperlis/adam-reel.tsx` |
| Adam Clients | Adam Perlis | Large hoverable list of select client names with role label. | `components/adamperlis/adam-clients.tsx` |
| Adam Logos | Adam Perlis | Marquee train of client wordmarks between hairlines. | `components/adamperlis/adam-logos.tsx` |
| Adam Testimonials | Adam Perlis | Three selectable quote cards on wash and lilac. | `components/adamperlis/adam-testimonials.tsx` |
| Adam Explore | Adam Perlis | Four explore cards with meta, contents list and arrows. | `components/adamperlis/adam-explore.tsx` |
| Adam CTA | Adam Perlis | Centred closing call to build your app on a wash panel. | `components/adamperlis/adam-cta.tsx` |
| Adam Footer | Adam Perlis | Footer with copyright, links and copyable terminal command. | `components/adamperlis/adam-footer.tsx` |
| LightOrigins Navbar | LightOrigins | Pale header with red plus mark, language toggle and dark numbered menu overlay. | `components/lightorigins/light-navbar.tsx` |
| LightOrigins Hero | LightOrigins | Giant Mind To Matter headline over twin red circles, wireframe linework and coordinate markers. | `components/lightorigins/light-hero.tsx` |
| LightOrigins Scaling | LightOrigins | Action-token explainer with mono APT label, token chips and three-step diagram cards. | `components/lightorigins/light-scaling.tsx` |
| LightOrigins Forms | LightOrigins | Dark carousel of robot forms with wireframe panels, counter, dots and arrows. | `components/lightorigins/light-forms.tsx` |
| LightOrigins Vision | LightOrigins | Lilac vision statement with red Life accent, orbit rings and pill About link. | `components/lightorigins/light-vision.tsx` |
| LightOrigins Principles | LightOrigins | Three numbered principle rows with hairlines, red active dot and expanding emphasis. | `components/lightorigins/light-principles.tsx` |
| LightOrigins People | LightOrigins | Team section with giant headline and four founder role cards with initial discs. | `components/lightorigins/light-people.tsx` |
| LightOrigins CTA | LightOrigins | Dark closing call with twin red marks, dotted arcs and contact or join buttons. | `components/lightorigins/light-cta.tsx` |
| LightOrigins Footer | LightOrigins | Dark footer with hello and hr emails, link columns, language toggle and giant wordmark. | `components/lightorigins/light-footer.tsx` |
| Vonder Navbar | Vonder | Cream header with menu, centred wordmark, shop account cart and dark overlay menu. | `components/vonder/vonder-navbar.tsx` |
| Vonder Hero | Vonder | Slate hero with giant cream serif wordmark cropped by profile silhouette and sunglasses. | `components/vonder/vonder-hero.tsx` |
| Vonder Intro | Vonder | Serif manifesto with six models statement and dark watch-the-film panel. | `components/vonder/vonder-intro.tsx` |
| Vonder Day | Vonder | Numbered day timeline with selectable voice moments and answer cards. | `components/vonder/vonder-day.tsx` |
| Vonder Configurator | Vonder | Frame colour and lens configurator with live glasses tint and add to cart. | `components/vonder/vonder-configurator.tsx` |
| Vonder Models | Vonder | Timeless design model cards with eyeglasses and sunglasses toggle. | `components/vonder/vonder-models.tsx` |
| Vonder Memory | Vonder | Dark personal memory graph with clickable nodes and privacy line. | `components/vonder/vonder-memory.tsx` |
| Vonder Features | Vonder | What you will love accordion covering AI, notes, music and privacy. | `components/vonder/vonder-features.tsx` |
| Vonder Presence | Vonder | Less phone presence cards, personal feed timeline and just-ask chat mock. | `components/vonder/vonder-presence.tsx` |
| Vonder Testimonials | Vonder | Look ahead testimonial switcher between Antwerp and Oslo models. | `components/vonder/vonder-testimonials.tsx` |
| Vonder Details | Vonder | Product detail spec grid: acetate, 30g, stereo sound and 16h battery. | `components/vonder/vonder-details.tsx` |
| Vonder Prescription | Vonder | Prescription made simple five clickable steps with progress bar. | `components/vonder/vonder-prescription.tsx` |
| Vonder Footer | Vonder | Dark newsletter footer with link columns and giant cropped wordmark. | `components/vonder/vonder-footer.tsx` |
| Fitosauna Navbar | Fitosauna | Dark header with expandable menu, language switch, centred brand and consultation CTA. | `components/fitosauna/fito-navbar.tsx` |
| Fitosauna Hero | Fitosauna | Warm dark hero with wooden barrel sauna, relief headline and showreel card. | `components/fitosauna/fito-hero.tsx` |
| Fitosauna Recovery | Fitosauna | Recovery statement with health line, consultation CTA and key stats. | `components/fitosauna/fito-recovery.tsx` |
| Fitosauna Benefits | Fitosauna | Seven selectable steam benefits with counter, arrows and progress bar. | `components/fitosauna/fito-benefits.tsx` |
| Fitosauna Therapy | Fitosauna | Safe therapy section with adjustable heat slider and breath-easy design. | `components/fitosauna/fito-therapy.tsx` |
| Fitosauna Homes | Fitosauna | Designed for European homes five selectable feature rows with wood panel. | `components/fitosauna/fito-homes.tsx` |
| Fitosauna Comparison | Fitosauna | Comparison table against regular and infrared saunas across five measures. | `components/fitosauna/fito-comparison.tsx` |
| Fitosauna Standards | Fitosauna | Long-term use standards with thermo aspen panel and three numbered rows. | `components/fitosauna/fito-standards.tsx` |
| Fitosauna Testimonials | Fitosauna | Verified customer carousel with counter, next control and Google rating. | `components/fitosauna/fito-testimonials.tsx` |
| Fitosauna Choose | Fitosauna | Choose your sauna models with thirty-day risk-free guarantee panel. | `components/fitosauna/fito-choose.tsx` |
| Fitosauna Footer | Fitosauna | Email signup footer with link columns and giant brand wordmark. | `components/fitosauna/fito-footer.tsx` |
| Michelangelus Navbar | Michelangelus | Pale top bar with pink serif wordmark, italic typeface credit and bordered section pills with plus marks. | `components/michelangelus/michel-navbar.tsx` |
| Michelangelus Hero | Michelangelus | Blue halftone hero with giant pink serif letters, statue silhouette and white timeless-serif headline. | `components/michelangelus/michel-hero.tsx` |
| Michelangelus Ink | Michelangelus | Cream foundation section with construction-grid Rg specimen, glyph count and style count. | `components/michelangelus/michel-ink.tsx` |
| Michelangelus Voice | Michelangelus | Dark research section toggling handwritten lowercase voice against monumental uppercase inscription. | `components/michelangelus/michel-voice.tsx` |
| Michelangelus Styles | Michelangelus | Pink polyphony section with four selectable style cards and giant live specimen word. | `components/michelangelus/michel-styles.tsx` |
| Michelangelus Glyphset | Michelangelus | Glyph category tabs with selectable character grid and dark selected-glyph panel. | `components/michelangelus/michel-glyphset.tsx` |
| Michelangelus Metrics | Michelangelus | Weight selector beside giant Rg with dashed ascender cap x-height baseline descender guides. | `components/michelangelus/michel-metrics.tsx` |
| Michelangelus Download | Michelangelus | Blue halftone download panel with giant italic M, licence note and download button. | `components/michelangelus/michel-download.tsx` |
| Michelangelus Footer | Michelangelus | Dark footer with type news signup, link columns and giant cropped wordmark. | `components/michelangelus/michel-footer.tsx` |
| Pryzm Navbar | Pryzm | Black header with serif wordmark, three links and dark pill studio and sign-in actions. | `components/pryzm/pryzm-navbar.tsx` |
| Pryzm Hero | Pryzm | Black hero scattered with labelled gradient look tiles above a bottom-left headline and CTAs. | `components/pryzm/pryzm-hero.tsx` |
| Pryzm Flow | Pryzm | Node-graph studio section wiring gradient and effects into a live resolving preview. | `components/pryzm/pryzm-flow.tsx` |
| Pryzm Remix | Pryzm | Inspiration gallery of eight gradient look cards with effect tags and Pro badges. | `components/pryzm/pryzm-remix.tsx` |
| Pryzm Embed | Pryzm | Ship-as-code section with live gradient preview beside a copyable component snippet. | `components/pryzm/pryzm-embed.tsx` |
| Pryzm Pricing | Pryzm | Monthly yearly toggle with Free and Pro export pricing cards and feature lists. | `components/pryzm/pryzm-pricing.tsx` |
| Pryzm FAQ | Pryzm | Good-questions accordion covering free limits, commercial use, sharing and formats. | `components/pryzm/pryzm-faq.tsx` |
| Pryzm Newsletter | Pryzm | Stay-in-the-loop email capture panel with gradient strip and unsubscribe note. | `components/pryzm/pryzm-newsletter.tsx` |
| Pryzm CTA | Pryzm | Closing call with giant headline, gradient look tile and studio pricing actions. | `components/pryzm/pryzm-cta.tsx` |
| Pryzm Footer | Pryzm | Black footer with serif wordmark, product columns and original-backgrounds line. | `components/pryzm/pryzm-footer.tsx` |
| Napolitano Loader | Napolitano | Black loading screen with giant percentage counter, mint progress bar and name role footer. | `components/napolitano/nap-loader.tsx` |
| Napolitano Navbar | Napolitano | Light welcome pill bar with round menu button, mono location note and contact pill. | `components/napolitano/nap-navbar.tsx` |
| Napolitano Menu | Napolitano | Black full menu with numbered giant links, project invitation and mint contact action. | `components/napolitano/nap-menu.tsx` |
| Napolitano Hero | Napolitano | Dot-grid light hero with giant two-line name, floating monochrome tiles and contact pill. | `components/napolitano/nap-hero.tsx` |
| Napolitano Slider | Napolitano | Selected-work slider with counter, giant project name over gradient panel and arrows. | `components/napolitano/nap-slider.tsx` |
| Napolitano Widgets | Napolitano | Weather, local-time and sound widget tiles in white and black rounded cards. | `components/napolitano/nap-widgets.tsx` |
| Napolitano Contact | Napolitano | Black closing contact block with giant invitation, mint action and copy-email pill. | `components/napolitano/nap-contact.tsx` |
| A Call for Help Hero | A Call for Help | Watercolour winter hero with giant brown condensed title over a pale pine and snowfall. | `components/acallforhelp/cold-hero.tsx` |
| A Call for Help Signs | A Call for Help | Notice section with three selectable warning-sign cards on warm paper. | `components/acallforhelp/cold-signs.tsx` |
| A Call for Help Question | A Call for Help | Navy ask-first section with serif prompt card and respect-the-answer toggle. | `components/acallforhelp/cold-question.tsx` |
| A Call for Help Call | A Call for Help | Region list for the cold-night phone beside a brown call panel with giant number. | `components/acallforhelp/cold-call.tsx` |
| A Call for Help Donate | A Call for Help | Three donation tiers for meal, warming bundle and shelter with selectable cards. | `components/acallforhelp/cold-donate.tsx` |
| A Call for Help Share | A Call for Help | Sky-gradient share section with giant condensed invitation and copy-link action. | `components/acallforhelp/cold-share.tsx` |
| A Call for Help About | A Call for Help | About the painting experiment with serif story text and typeface credits. | `components/acallforhelp/cold-about.tsx` |
| A Call for Help Footer | A Call for Help | Brown footer with giant title, helpline call action and donate button. | `components/acallforhelp/cold-footer.tsx` |
| Andreas Portfolio Navbar | Andreas Portfolio | Pill navigation bar with brand mark, section links and book-a-call action. | `components/andreas/andreas-navbar.tsx` |
| Andreas Portfolio Hero | Andreas Portfolio | Oversized headline with serif italic accent, intro and pastel tag pills. | `components/andreas/andreas-hero.tsx` |
| Andreas Portfolio Work | Andreas Portfolio | Three case-study cards with recreated inbox, search and energy dashboard mocks. | `components/andreas/andreas-work.tsx` |
| Andreas Portfolio Play | Andreas Portfolio | Experiment tile grid with pastel grounds, icons and category labels. | `components/andreas/andreas-play.tsx` |
| Andreas Portfolio About | Andreas Portfolio | Statement headline, story paragraph and four selectable value cards. | `components/andreas/andreas-about.tsx` |
| Andreas Portfolio Writing | Andreas Portfolio | Article index rows with titles, excerpts and hover arrow discs. | `components/andreas/andreas-writing.tsx` |
| Andreas Portfolio Footer | Andreas Portfolio | Black contact footer with giant invitation, copy-email pill and socials. | `components/andreas/andreas-footer.tsx` |
| Andreas Portfolio Menu | Andreas Portfolio | Full menu panel with giant section links, notes and social row. | `components/andreas/andreas-menu.tsx` |
| Oveay Intro | Oveay | Centered name intro that rises into the header over a dark fullscreen frame. | `components/oveay/oveay-intro.tsx` |
| Oveay Navbar | Oveay | Transparent-over-film header with centered name and right uppercase links. | `components/oveay/oveay-navbar.tsx` |
| Oveay Hero | Oveay | Fullscreen cinematic project frame with rotating titles and indicators. | `components/oveay/oveay-hero.tsx` |
| Oveay Footer | Oveay | Minimal 10px uppercase copyright bar over black. | `components/oveay/oveay-footer.tsx` |

| BooleanSequence Loader | BooleanSequence | Black loading screen with a dim binary sign field and a giant counting percent. | `components/booleansequence/booleansequence-loader.tsx` |

| BooleanSequence Navbar | BooleanSequence | Transparent black navbar with a two-weight wordmark and segmented sign-mode controls. | `components/booleansequence/booleansequence-navbar.tsx` |

| BooleanSequence Hero | BooleanSequence | Generative red plus/minus sign field behind a giant white headline; clicking reshapes the wave. | `components/booleansequence/booleansequence-hero.tsx` |

| BooleanSequence Concept | BooleanSequence | Giant red three-line statement with inline sign chips and two red text columns on the right half. | `components/booleansequence/booleansequence-concept.tsx` |

| BooleanSequence Society | BooleanSequence | Split panel with a distant sign crowd and an altitude slider that zooms the field. | `components/booleansequence/booleansequence-society.tsx` |

| BooleanSequence Verbs | BooleanSequence | Numbered verb list beside a framed sign field that changes with the selected verb. | `components/booleansequence/booleansequence-verbs.tsx` |

| BooleanSequence Alphabets | BooleanSequence | Sliding strip of three monitor cards, each showing a different sign alphabet and colour pairing. | `components/booleansequence/booleansequence-alphabets.tsx` |

| BooleanSequence Playground | BooleanSequence | Pale pink playground with a live sign field driven by colour swatches, characters and sliders. | `components/booleansequence/booleansequence-playground.tsx` |

| BooleanSequence Exhibition | BooleanSequence | Exhibition page section with a three-monitor panel, statement, metadata grids and gallery placeholders. | `components/booleansequence/booleansequence-exhibition.tsx` |

| BooleanSequence Footer | BooleanSequence | Warm grey footer with a giant scrolling sign marquee, statement and mono table in electric blue. | `components/booleansequence/booleansequence-footer.tsx` |

## Use a component

Three steps — the dashboard's detail page shows the same three steps for every component:

```tsx
// 1. Copy the code (or the file) into your project
//    components/catalog/ecommerce-catalog.tsx

// 2. Import & use it
import EcommerceCatalog from "./components/catalog/ecommerce-catalog";

export default function ShopPage() {
  return <EcommerceCatalog />;
}

// 3. Swap the placeholder text, colors and data with your own
```

Requirements: React 19 + Tailwind CSS v4 + `lucide-react`.

## Use the vault with AI

Send the vault's link to any AI (v0, ChatGPT, Claude, Cursor) and it can pick and use the components itself:

1. The AI reads the catalog at [`/registry.json`](https://ui-component-vault.vercel.app/registry.json) — every registry field, plus `sourceUrl` (raw GitHub link per file) and `source` (the complete `.tsx` file). A short summary lives in [`/llms.txt`](https://ui-component-vault.vercel.app/llms.txt).
2. It picks the best-matching components by category and description, fetches the code, and adapts colors and branding to the target project.
3. The dashboard footer has a **"Copy instruction for AI"** button with a ready-to-paste instruction and the catalog links.

> Not every AI can fetch external URLs. If yours can't, attach `public/registry.json` directly to its chat — it contains everything.

## Add a component

1. **Add the file** at `components/<category>/<name>.tsx` — one self-contained React + TypeScript + Tailwind file, responsive, `lucide-react` icons, clean placeholder content.
2. **Add one entry to `registry.json`** — `id`, `name`, `category`, `description`, `path`, `palette` (hex array), `font`, `added` (`YYYY-MM-DD`), and `aiPrompt` (English, 120–180 words, for recreating the component with AI). The prompt must follow the strict format: start with an output contract (`Output ONLY one self-contained React + TypeScript file (<file>.tsx, default export). No other files, ...`), state `Tailwind CSS v4 (no tailwind.config, no CDN)` + `lucide-react`, describe the layout with exact numbers taken from the source file (hex colors, padding, gaps, sizes, breakpoints), and end with props (names + defaults) and state. Never invent a number that isn't in the source — describe behavior instead. Every prompt is checked by `npm run validate:prompts` (runs automatically as the first step of `npm run build`): it verifies word count, the `Output ONLY` opening, the Tailwind v4 mention, the file name, and that every hex color and prop name in the prompt actually exists in the source file. Optional fields control how the dashboard shows it: `layout` (short layout note on the detail page), `designWidth` (render width in the card, in px, default 1280; use about 768 for navbars and 480 for small cards), `detailWidth` (maximum width on the detail page, in px; leave out for full width), `previewProps` (props for a component without defaults), and `still` (path of an image in `public/` that the card shows instead of the running component; use it for WebGL components, which stall the scroll when they start, and for menus, dialogs and the like, which show nothing until they are opened; take the picture again when the component changes). Nothing needs registering in `src/`: the dashboard finds the file through `path` and downloads it when its card is about to scroll into view.
3. **Add one row to the table above** and run `npm run build` to verify. Search, filters, stats, and detail pages update automatically from `registry.json`.

The AI index regenerates automatically during `npm run build` (or manually with `npm run build:ai-index`).

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Vite 8 + React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Fonts | Archivo, Instrument Serif (display), Anton (Agats), Playfair Display (Magugu), Eurostile (6G Studio) |
| Hosting | Vercel — every push to `main` auto-deploys |
| AI index | `scripts/build-ai-index.mjs` → `public/registry.json` + `public/llms.txt` |

## Project structure

```text
ui-component-vault/
├── registry.json            # Single source of truth: all components
├── brand/                   # Logo kit — symbol, lockups, favicon, guidelines
├── components/
│   ├── agats/               # Agats agency — hero, services accordion, featured work
│   ├── catalog/             # Ecommerce catalog + 5 standalone sub-components
│   ├── 6g-studio/           # 6G Studio — navbar, hero, works list, clients, about, footer, lightbox
│   ├── hero/
│   ├── navbar/
│   └── portfolio/           # 11 sections rebuilt from wahid-firnas.my.id
├── public/
│   ├── registry.json        # Auto-generated from root registry.json
│   └── llms.txt             # Auto-generated intro for AI
├── scripts/
│   └── build-ai-index.mjs   # Generator for public/registry.json + llms.txt
└── src/
    ├── App.tsx              # Dashboard — search, filter, grid, detail
    ├── main.tsx
    └── index.css            # Tailwind CSS v4
```

## Design principles

Minimalist, modern, editorial. Strong hierarchy, good typography, consistent spacing, a restrained palette — no gradients, glow, or decoration without a function. The dashboard itself follows the same rules: paper `#F4F3EF`, ink `#111110`, one functional lime accent `#D9F24F`.

The logo is the **"Open Door"**: a solid panel with a vault door swinging open and a single lime component peeking out. The full kit (color / black / white / small symbols, horizontal & stacked lockups, favicon, usage guidelines) lives in [`brand/`](brand/).

## Found a design worth dissecting?

Open an issue with the URL — the most interesting sections get rebuilt as components and added to the vault.
