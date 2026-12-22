// Hero — clean-room rebuild of the Autopilot launch hero; placeholder data, CSS/SVG visuals only, no original assets.
// Composition mirrors the source thumbnail: headline top-left, floating glass chart cards centre, giant wordmark bottom-left.
import { ArrowRight, TrendingDown, TrendingUp } from "lucide-react";

export interface AutopilotHeroCard {
  ticker: string;
  price: string;
  change: string;
  up: boolean;
  points: string;
}

export interface AutopilotHeroProps {
  tickers?: string[];
  headline?: string;
  subline?: string;
  wordmark?: string;
  ctaLabel?: string;
  cards?: AutopilotHeroCard[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

const DEFAULT_CARDS: AutopilotHeroCard[] = [
  { ticker: "NVDA", price: "$182.40", change: "+4.2%", up: true, points: "0,34 18,30 36,32 54,22 72,24 90,12 108,6" },
  { ticker: "AAPL", price: "$231.10", change: "+1.8%", up: true, points: "0,30 18,28 36,24 54,26 72,18 90,16 108,10" },
  { ticker: "TSLA", price: "$248.90", change: "-2.1%", up: false, points: "0,10 18,14 36,12 54,20 72,22 90,30 108,34" },
  { ticker: "GOOG", price: "$174.60", change: "+2.6%", up: true, points: "0,32 18,26 36,28 54,20 72,14 90,16 108,8" },
  { ticker: "AMZN", price: "$205.30", change: "-0.9%", up: false, points: "0,14 18,12 36,18 54,16 72,24 90,26 108,30" },
  { ticker: "META", price: "$585.20", change: "+3.4%", up: true, points: "0,36 18,32 36,26 54,28 72,18 90,12 108,6" },
];

const CARD_POS = [
  "left-[2%] top-[4%] -rotate-6",
  "right-[4%] top-[0%] rotate-3",
  "left-[8%] bottom-[6%] rotate-2",
  "right-[0%] bottom-[12%] -rotate-3",
  "left-[38%] top-[-4%] rotate-6 hidden lg:block",
  "right-[30%] bottom-[-2%] -rotate-2 hidden lg:block",
];

function ChartCard({ card, className }: { card: AutopilotHeroCard; className: string }) {
  const color = card.up ? "#3CBE69" : "#EA384C";
  return (
    <div className={`absolute w-[168px] rounded-[18px] border border-[#222222] bg-[#141414]/85 p-3.5 shadow-2xl backdrop-blur-md md:w-[196px] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em]">{card.ticker}</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium" style={{ color }}>
          {card.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {card.change}
        </span>
      </div>
      <p className="mt-1 text-[20px] font-medium tracking-tight">{card.price}</p>
      <svg viewBox="0 0 108 40" className="mt-2 h-10 w-full" aria-hidden>
        <polyline points={card.points} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function AutopilotHero({
  tickers = ["NVDA", "AAPL", "GOOG", "AMZN", "TSLA", "META", "MSFT"],
  headline = "Instant access to the world's capital.",
  subline = "Become a Pilot and launch your first fund in minutes.",
  wordmark = "Autopilot",
  ctaLabel = "Launch",
  cards = DEFAULT_CARDS,
}: AutopilotHeroProps) {
  return (
    <section style={{ fontFamily: FONT }} className="relative flex min-h-[720px] flex-col overflow-hidden bg-[#0D0D0D] px-4 pb-8 pt-6 text-[#F1F2F3] md:px-10 md:pt-8">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 45% at 68% 42%, rgba(60,190,105,0.12) 0%, transparent 70%), radial-gradient(40% 35% at 85% 70%, rgba(234,56,76,0.07) 0%, transparent 70%)" }} />

      <div className="relative flex flex-wrap gap-2">
        {tickers.map((t) => (
          <span key={t} className="rounded-full border border-[#222222] bg-[#141414] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#DCDDE0]">{t}</span>
        ))}
      </div>

      <div className="relative mt-10 grid flex-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div className="relative z-10 max-w-[560px]">
          <h1 className="text-[44px] font-medium leading-[0.98] tracking-tight md:text-[72px]">{headline}</h1>
          <p className="mt-5 max-w-[420px] text-[16px] leading-relaxed text-[#DCDDE0] md:text-[18px]">{subline}</p>
          <a href="#" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F1F2F3] px-6 py-3 text-[14px] font-medium text-[#0D0D0D] transition hover:bg-white">
            {ctaLabel} <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="relative mx-auto h-[380px] w-full max-w-[640px] md:h-[440px]" aria-hidden>
          <div className="absolute left-1/2 top-1/2 h-[320px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-[110px] border border-[#222222] md:h-[400px] md:w-[260px]" style={{ background: "radial-gradient(80% 60% at 50% 30%, #2a2a2a 0%, #151515 55%, #0D0D0D 100%)" }} />
          <div className="absolute left-1/2 top-[16%] h-24 w-24 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #4a4a4a 0%, #1c1c1c 70%)" }} />
          <div className="absolute bottom-[10%] left-1/2 h-[46%] w-[62%] -translate-x-1/2 rounded-t-[120px]" style={{ background: "linear-gradient(180deg,#242424 0%,#121212 100%)" }} />
          {cards.slice(0, 6).map((card, i) => (
            <ChartCard key={card.ticker} card={card} className={CARD_POS[i]} />
          ))}
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#222222] pt-4">
        <p className="text-[16vw] font-medium leading-[0.82] tracking-tight md:text-[150px]">{wordmark}</p>
        <a href="#" className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F1F2F3] px-6 py-3 text-[14px] font-medium transition hover:bg-[#F1F2F3] hover:text-[#0D0D0D]">
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
