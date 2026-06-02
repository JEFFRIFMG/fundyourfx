# Wave 1 Section Specs — WhyUs, Tools, About, Stats, Comparison, OfferBanner

Shared design vocabulary (extracted from live site):
- EYEBROW PILL: inline-block 16px w700 rgb(178,178,178) lh-16, bg rgba(34,80,239,0.1), rounded-[52px], px-3 py-2, shadow [0 4px 16px rgba(0,0,0,0.25), 0 2px 8px rgba(34,80,239,0.15), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.1)]
- H2: 42px/58px w700 `.fyfx-gradient-text`, centered
- SUB: 18px/30px w400 rgb(167,173,190)
- CARD: bg rgba(34,80,239,0.1), rounded-2xl, border 0.8px rgba(255,255,255,0.1)
- GRADIENT BTN: rounded-full px-6 py-4 16px white, bg linear-gradient(180deg, rgb(76,117,225), rgb(33,81,242))
- GLASS BTN: rounded-full px-6 py-4 16px white, bg rgba(34,80,239,0.2), border 0.8px rgba(34,80,239,0.2), inset shadow as eyebrow

## WhyUsSection (`src/components/WhyUsSection.tsx`, static)
- Screenshot: whyus-section.png
- Header: eyebrow "Why Us", h2 "What Makes Us Stand Out", sub "Why FundYourFX Is the Trader's Number One Choice"
- Wrapper panel (rounded-3xl, border white/10, relative overflow-hidden) with two bg images: /images/fyfx-assets-box-why-us-left.png (absolute left) + /images/fyfx-assets-box-why-us-right.png (absolute right), decorative
- 3×2 grid (gap-px borders style — thin dividers): items each p-8: icon 36px (icons.tsx: FeatureTrustedSince2021ImageIcon, Feature24hDailyRewardsImageIcon, FeatureNoConsistencyRulesImageIcon, FeatureStaticDrawdownImageIcon, FeatureTotalRewardsImageIcon, FeatureBestConditionsImageIcon) + title 18px w700 + desc 16px rgb(178,178,178)
- Items: Trusted Since 2021 / Built over 5 years and trusted by thousands of traders from 160+ countries. | 24h Daily Rewards / No long waiting periods, request your rewards and get paid fast. | No Consistency Rules / Trade your own strategy without strict consistency requirements. | Static Drawdown / No trailing drawdown moving against you while you trade. | $36m+ Total Rewards / Over $36 million already paid out. You could be next! | Awarded For Best Trading Conditions / Recognized for creating a trading environment designed around traders.

## ToolsSection (`src/components/ToolsSection.tsx`, marquee)
- Screenshot: tools-section.png
- Header: eyebrow "Tools", h2 "Proven Tools for Your Success", sub "Designed for real results, giving traders the edge they need to succeed."
- Marquee row (fyfx-marquee-scroll 50s, pause hover, mask fade edges) of 6 cards (~365×120): top row: icon 32px + title 18px w600 + optional "Coming Soon" badge (small glass pill 12px) + arrow ↗ at right; desc 14-16px muted below
- Cards: AI Trading Coach (Coming Soon, /images/fyfx-asset-ai-coach-icon.png) "AI-powered performance analytics and journaling tools. No investment advice provided." | Copy Trading (Coming Soon, ai-coach icon reuse) "Sync trades across your own accounts, with risk controls and transparent performance." | Trading Journal (Coming Soon, mt5 icon reuse OK) "Track and analyze your trading performance." | TradingView (/images/fyfx-asset-trading-view-icon.png) "Advanced charts using market-derived price feeds for simulation." | MatchTrader (/images/fyfx-asset-matchtrade-icon.png) "Fast, modern trading platform with intuitive charts and execution." | MetaTrader 5 (Coming Soon, /images/fyfx-asset-mt5-icon.png) "Professional trading platform with advanced tools and automation."

## AboutSection (`src/components/AboutSection.tsx`, static)
- Screenshots: about-section.png, about-section-2.png
- 2-col: LEFT world map (/images/fyfx-asset-about-us-maps-bg.png as img or bg, ~50%) with 2 location pins (small cards: flag dot + "Victoria, Hong Kong / Global Headquarter" and "Jakarta, Indonesia / Office")
- RIGHT: eyebrow "About FundYourFX", h2 (left-aligned) "Who We Are and Our Mission", paragraph: "Since 2021, our goal has been to innovate prop trading. As one of the first firms to offer real Instant Funding, we've introduced several industry-shaping products. Our mission is simple: provide services that genuinely help traders scale. Backed by a 75+ fintech team and trusted by thousands worldwide, FundYourFX is redefining what modern prop trading should be."
- Video card (bg /images/fyfx-asset-company-preview.png, rounded-2xl): "FundYourFX / Company Overview" + "Play Video" glass button (no real video needed; link #)
- Buttons row: "About Us ↗" (glass) → /about/, "Contact Us ↗" (glass) → /contact/
- Awards row (3 cards, bg /images/fyfx-asset-certificate-frame-01.png contain): images /images/fyfx-asset-funded-trading-award-01.png, /images/fyfx-asset-my-trading-review-award-01.png (use twice: my-trading-review appears 2x)

## StatsSection (`src/components/StatsSection.tsx`, client — count-up on view)
- Screenshot: about-section-2.png (bottom)
- bg ray image /images/fyfx-assets-FYFX-ray-light-revert.webp behind (decorative)
- Eyebrow "Fast. Global. Proven."; h2 "Our Numbers Speak for Themselves"
- 4 stats (count up when scrolled into view via IntersectionObserver, ~1.5s): +36M "In Payouts" (orb /images/fyfx-assets-frame-coin-x1.webp) | 150+ "Active Countries" (frame-globe) | 24h "Guaranteed Payout" (frame-time) | 220,000 "Active Traders" (frame-account)
- Stat: value 36-42px w700 white; label 16px muted; orb image ~80px
- Below: "Featured by Leading Brands" heading + logo row: /images/fyfx-assets-brand-logo-new-ttp-x4.webp, -tu-, -ft-, -tf- (~h-8, opacity-80)

## ComparisonSection (`src/components/ComparisonSection.tsx`, static)
- Screenshot: comparison-section.png
- Header: eyebrow "Comparison", h2 "Choosing FundYourFX Over Others", sub "Discover how our unique funding model, payout speed, and trader-first conditions set a new standard."
- Two columns (gap-6): LEFT header "Other Prop Firms" (h2 22px w600 muted); RIGHT header FundYourFX logo (/images/fyfx-v5-logo.png h-8)
- 5 paired rows; left cards (CARD with border white/10, p-5, flex gap-3): ✕ circle icon (white/40) + text 16px rgb(178,178,178); right cards (CARD with border rgba(33,81,242,0.5), bg rgba(34,80,239,0.15)): ⚡ blue icon + text white
- LEFT rows: Often run short-term, unstable business models. | Offer standard, prop firm products with little innovation. | Use B-Book execution, which often results in a conflict of interest. | Hidden Rules and slow and conditional payouts. | Provide limited scaling with unrealistic requirements.
- RIGHT rows: Has operated sustainably since 2021 with a proven track record. | Offers innovative, next-generation prop firm products. | Uses advanced risk management to Programme analytics designed to support simulated performance integrity and rule enforcement. | Transparent Rules and fast and consistent payouts. | Provides realistic, performance-based scaling.
- Below center: GRADIENT BTN "Get Started Now" → #challengeSelection

## OfferBanner (`src/components/OfferBanner.tsx`, client — copy code)
- Strip (boxed 1140, CARD, bg image /images/fyfx-assets-bg-light-ray-mix-x1.webp cover, rounded-2xl, p-8, flex justify-between items-center; stacks mobile):
- Left: eyebrow "Exclusive Offer" small; h2 "New to FundYourFX? 55% OFF" (28px w700, "55% OFF" can be blue); sub "Start your first account with our highest discount ever."
- Right: code chip "NEW55" (dashed border white/30 rounded-lg px-4 py-2 font-bold tracking-wide) + "Copy Code" glass button (navigator.clipboard.writeText("NEW55"), brief "Copied!" state) + "Get Funded" GRADIENT BTN → #challengeSelection
