# TrustedSection Specification
- **Target:** `src/components/TrustedSection.tsx` (server component)
- **Screenshot:** `docs/design-references/trusted-section.png`
- **Interaction model:** static (hover swaps light-effect image)

## Header (centered, same pattern as steps)
- Eyebrow pill "Process" (16px w700 rgb(178,178,178), bg rgba(34,80,239,0.1), rounded-[52px], px-3 py-2, inset shadow)
- h2 "Built for Serious Traders" 42px/58px w700 `.fyfx-gradient-text`
- sub (18px/30px rgb(167,173,190), max-w ~755px centered): "This makes FundYourFX one of the most trusted prop firm. Powerful funding, fast payouts, and real opportunities to grow."

## Cards row (3 cols desktop, gap ~16px, mt-10; stack mobile)
Card: 369×421; px-6 (padding 0 24px); pb-6; bg rgba(34,80,239,0.1); rounded-2xl; border 0.8px solid rgba(255,255,255,0.1); overflow hidden; flex-col; per-card backgroundImage (cover):
1. "Scale to $6M Funding" — bg `/images/fyfx-assets-bg-box-scale-scaling-plan.png` — desc "Grow your funding all the way to $6M with our industry-leading scaling plan." — illustration: light-effect-bg.png (368×355, absolute top, full-card glow) + pointer-up.svg (24×149) positioned center of illustration area
2. "Built for Consistent Performance" — bg `/images/fyfx-asset-gauge-meters.svg` (position 50% 0%) — desc "Fair evaluations with no consistency rules, in a trading environment designed for your long-term success." — illustration: light-effect + needles-gauge.svg (96×93 center)
3. "Fast Payouts. Real Rewards." — bg `/images/fyfx-asset-stick-bar-bg.png` (cover center) — desc "Turn your trading results into real income. Get paid in as little as 24 hours." — illustration: light-effect + stick-bar-1.svg (262×231) + "Be The First" small tag top-right of illustration
- Illustration area: relative h-[280px] (fills top), images centered/bottom-anchored
- Hover: swap `/images/fyfx-asset-light-effect-bg.png` → `/images/fyfx-asset-light-effect-bg-hover.png` (both rendered, opacity crossfade on group-hover, transition ~300ms)
- Title 20px/30px w600 white (mt-auto), desc 16px/26px w400 rgb(178,178,178)
