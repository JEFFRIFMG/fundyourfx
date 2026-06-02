interface Tool {
  title: string;
  badge?: string;
  iconSrc: string;
  desc: string;
}

const tools: Tool[] = [
  {
    title: "AI Trading Coach",
    badge: "Coming Soon",
    iconSrc: "/images/fyfx-asset-ai-coach-icon.png",
    desc: "AI-powered performance analytics and journaling tools. No investment advice provided.",
  },
  {
    title: "Copy Trading",
    badge: "Coming Soon",
    iconSrc: "/images/fyfx-asset-ai-coach-icon.png",
    desc: "Sync trades across your own accounts, with risk controls and transparent performance.",
  },
  {
    title: "Trading Journal",
    badge: "Coming Soon",
    iconSrc: "/images/fyfx-asset-mt5-icon.png",
    desc: "Track and analyze your trading performance.",
  },
  {
    title: "TradingView",
    iconSrc: "/images/fyfx-asset-trading-view-icon.png",
    desc: "Advanced charts using market-derived price feeds for simulation.",
  },
  {
    title: "MatchTrader",
    iconSrc: "/images/fyfx-asset-matchtrade-icon.png",
    desc: "Fast, modern trading platform with intuitive charts and execution.",
  },
  {
    title: "MetaTrader 5",
    badge: "Coming Soon",
    iconSrc: "/images/fyfx-asset-mt5-icon.png",
    desc: "Professional trading platform with advanced tools and automation.",
  },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div className="w-[365px] shrink-0 p-5 rounded-2xl bg-[rgba(34,80,239,0.1)] border-[0.8px] border-[rgba(255,255,255,0.1)]">
      <div className="flex items-center gap-3">
        <img src={tool.iconSrc} className="h-8 w-8 rounded-lg" alt="" />
        <span className="text-lg font-semibold text-white">{tool.title}</span>
        {tool.badge ? (
          <span className="text-xs text-white/80 px-2 py-1 rounded-full bg-[rgba(34,80,239,0.2)] border-[0.8px] border-[rgba(34,80,239,0.3)]">
            {tool.badge}
          </span>
        ) : null}
        <span className="ml-auto text-white/60">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </span>
      </div>
      <p className="mt-3 text-base leading-[26px] text-[rgb(178,178,178)]">{tool.desc}</p>
    </div>
  );
}

export function ToolsSection() {
  const cards = [...tools, ...tools];

  return (
    <section className="py-12 overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-4 text-center">
        <span className="inline-block text-base font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Tools
        </span>
        <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text mt-4">
          Proven Tools for Your Success
        </h2>
        <p className="text-lg leading-[30px] text-[rgb(167,173,190)] mt-2">
          Designed for real results, giving traders the edge they need to succeed.
        </p>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-4 [animation:fyfx-marquee-scroll_50s_linear_infinite] hover:[animation-play-state:paused]">
          {cards.map((tool, i) => (
            <ToolCard key={`${tool.title}-${i}`} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
