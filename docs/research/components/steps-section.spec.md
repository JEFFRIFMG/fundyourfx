# StepsSection Specification

## Overview
- **Target file:** `src/components/StepsSection.tsx` (server component, static)
- **Screenshot:** `docs/design-references/steps-section.png`
- **Interaction model:** static

## DOM Structure
Section (boxed 1140px) → header (eyebrow pill, h2, subtitle, centered) → row of 3 cards

## Computed Styles
### Section header (text-center, padding-y ~48px)
- Eyebrow pill "Process": fontSize 16px; fontWeight 700; color rgb(178,178,178); lineHeight 16px; pill: bg rgba(34,80,239,0.1); border-radius 52px; padding 8px 12px; backdrop-filter blur(2px); boxShadow rgba(0,0,0,0.25) 0 4px 16px, rgba(34,80,239,0.15) 0 2px 8px, rgba(255,255,255,0.25) 0 1px 0 inset, rgba(255,255,255,0.1) 0 -1px 0 inset
- h2 "How to Get Started": fontSize 42px; fontWeight 700; lineHeight 58px; shimmer gradient text (use `.fyfx-gradient-text` class from globals.css); margin-top ~16px
- Subtitle "Start earning with FundYourFX in just three simple steps:": fontSize 18px; fontWeight 400; lineHeight 30px; color rgb(167,173,190); margin-top ~8px

### Cards row (flex, gap ~18px, margin-top ~40px; 3 equal columns desktop, stack mobile)
Card (`.fyfx-branding-v5-step-box`, ~368×207):
- display flex; flex-direction column; gap 20px; padding 16px 24px; position relative
- bg: subtle dark card — use bg-[rgba(255,255,255,0.02)] with border border-[rgba(255,255,255,0.1)] rounded-2xl and a bottom radial blue glow (`fyfx-section-glow`-like, faint). (Original uses bg image fyfx-assets-bg-box-completed.png as card background — use `/images/fyfx-assets-bg-box-completed.png` as backgroundImage cover via inline style or arbitrary bg utility.)
- Header row: icon left (40×40), "Step N" badge right
  - Badge: fontSize 16px; fontWeight 700; white; padding 8px 12px; bg rgba(34,80,239,0.1); border-radius 52px; same inset boxShadow as eyebrow
  - Icons: use components from `src/components/icons.tsx`: Step1ChoosePlanIcon, Step2TradeEarnIcon, Step3GetPaidIcon (40×40)
- Title: fontSize 18px; fontWeight 700; lineHeight 28px; white
- Description: fontSize 16px; fontWeight 400; lineHeight 26px; color rgb(178,178,178)

## Text Content (verbatim)
1. Step 1 — "Choose Your Funding Plan" — "Select the account type that fits your trading style and start instantly."
2. Step 2 — "Trade & Earn Rewards" — "Follow clear rules with no hidden restrictions and achieve the targets."
3. Step 3 — "Get Paid Fast, Anytime" — "Request reward withdrawals and receive payouts within 24h via crypto or bank."

## Responsive
- Desktop: 3 columns. Mobile (<768): single column stack, full width.

## States & Behaviors
- N/A (no hover effects detected on cards)
