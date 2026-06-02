# ProgramsSection Specification

## Overview
- **Target file:** `src/components/ProgramsSection.tsx` (client component)
- **Screenshots:** `docs/design-references/pricing-section.png`, `pricing-card.png`
- **Interaction model:** click-driven nested tabs (program → variant → size → phase) + time-driven countdown
- **Data:** import `PRICING_VARIANTS` from `@/data/pricing` (40 size cards, verbatim site data)

## State model
- programTab: "1-step" | "2-step" | "instant-funding" | "10x-quest"
- variant per program: 1-step → [step-1-classic ("1-Step Classic", badge "Most popular"), step-1-pap ("1-Step Pay After Pass")]; 2-step → [step-2-classic ("2-Step Classic", badge "Most popular"), step-2-pro ("2-Step Pro", badge "New")]; instant-funding → [instant-funding-classic ("Instant Funding Classic"), instant-funding-pro ("Instant Funding Pro", badge "New")]; 10x-quest → [10x-quest ("10X Quest")] (no variant row)
- sizeIndex per variant (sizes from data; default first)
- phaseIndex per card (Phase 1 default)
- Tab switching: instant (transition: none) — active tab text color rgb(10,132,255) for size pills

## Section header (centered)
- Anchor id="challengeSelection" on section (header CTA links here); also id="pricing"
- Eyebrow pill "Programs" (same style as steps: 16px w700 rgb(178,178,178), bg rgba(34,80,239,0.1), rounded-[52px], px-3 py-2, inset shadow)
- h2 "Select Your Route to Success" — 42px/58px w700, `.fyfx-gradient-text`
- sub "Each trader is different, which is why we provide a range of tailored account options." — 18px/30px w400 rgb(167,173,190)

## Program tabs row (flex, gap 16px, 4 equal buttons, py-5)
- Button: flex items-center gap-[10px]; padding 12px 24px; fontSize 16px w700 white; lineHeight 16px; borderRadius 8px; height ~56px; icon 20×20 (icons.tsx: ChallengeBadgeCircleIcon for 1-Step, ChallengeBadgeRingIcon for 2-Step, ChallengeLightningIcon for Instant Funding, ChallengeQuestIcon for 10X Quest) + label + AngleDownIcon caret (~12px) at right
- ACTIVE: background linear-gradient(rgb(76,117,225) 0%, rgb(33,81,242) 100%)
- INACTIVE: backgroundColor rgba(34,80,239,0.2); border 0.8px solid rgb(33,81,242)

## Variant tabs row (flex, gap 16px; two half-width buttons; hidden for 10x-quest)
- Button: flex items-center justify-center gap-[10px]; padding 16px 24px; 16px w700 white; borderRadius 99px; height ~64px
- ACTIVE: gradient as above. INACTIVE: bg rgba(34,80,239,0.2); border 0.8px solid rgb(33,81,242)
- Badge ("Most popular"/"New"): 12px w700 white; padding 4px 12px; rounded-[52px]; ml-[10px]; inset shadow rgba(0,0,0,0.25) 0 4px 16px, rgba(34,80,239,0.15) 0 2px 8px, rgba(255,255,255,0.25) 0 1px 0 inset, rgba(255,255,255,0.1) 0 -1px 0 inset

## Size selector row (flex, gap 16px, py-5; each button flex-1 ~174×65)
- Radio style, flex-col items-center gap-3: indicator circle on top + label below
- Indicator: 33px circle; ACTIVE: border 1px solid rgb(10,132,255) + inner 20px circle bg linear-gradient(rgb(0,114,255) 0%, rgb(0,92,255) 100%); INACTIVE: border 1px solid rgba(255,255,255,0.3), no inner dot
- Label: 16px w600; ACTIVE color rgb(10,132,255), INACTIVE white
- NO transition (site disables them)

## Countdown pill (inside left card, below price)
- "🔥 Offer ends in 02 D 12 H 26 M" — live countdown; target = now + 2d 12h 26m at mount (site uses rolling offer); format DD D HH H MM M; 16px w500 white; pill bg rgba(34,80,239,0.2) border rgba(34,80,239,0.3) rounded-full px-3 py-1; hide for 10x-quest cards (no oldPrice → no offer; show only when oldPrice exists)

## Card grid (3 columns desktop: left price box ~292px, middle rules ~355px, right ~386px; gap ~24px; stacks on mobile)
### Left price box
- padding 24px; bg rgba(34,80,239,0.1); borderRadius 16px; border 0.8px solid rgba(10,132,255,0.39); flex-col gap-5
- Header: small circled icon (ChallengeBadgeCircleIcon 24px) + label (e.g. "1-Step Classic") 16px w700 white
- Price row: price 36px/46px w700 rgb(33,81,242); oldPrice 24px/34px w700 white line-through, gap-2 items-baseline
- countdown pill
- divider (border-t rgba(255,255,255,0.1))
- CTA "Start Trading" (link → ctaHref): 16px w600, padding 16px 24px, borderRadius 32px, background linear-gradient(rgb(76,117,255) 0%, rgb(26,79,255) 100%), full-width text-center
### Middle rules box (no bg; flex-col gap-5)
- Heading (includesHeading e.g. "$5K 1-Step Classic Includes:") 16px w700 white
- Phase toggle row (flex gap-2): pill buttons; ACTIVE: 16px w600 white, padding 9px 16px, rounded-full, gradient(rgb(76,117,225)→rgb(33,81,242)); INACTIVE: color rgba(242,242,242,0.6), bg rgba(34,80,239,0.2), border 0.8px solid rgb(33,81,242), rounded-[50px]
- Rows (mb-[15px] each): flex justify-between; left: check-circle icon (color #0A84FF, use CheckCircleFilledIcon or inline circle-check SVG outline style "far fa-check-circle") + label, 16px w500 white; right: value 16px w500 white
### Right box "All Accounts Include:"
- padding 24px; bg rgba(34,80,239,0.1); borderRadius 16px; border 0.8px solid rgb(33,81,242); flex-col gap-5
- Heading 16px w700 white
- 2-column grid of allInclude rows (first 5 left column, last 5 right column): each: label 16px white on top; below: check-circle icon (#0A84FF) + value
(NOTE: data rows order: indexes 0-4 = column 1, 5-9 = column 2)

## Responsive
- <1024px: program tabs 2×2 grid; variant tabs stack; size pills wrap (3 per row); card grid stacks vertically.
