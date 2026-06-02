# HeroSection Specification (includes PayoutTicker + FeaturePillsMarquee)

## Overview
- **Target file:** `src/components/HeroSection.tsx` (client component — rotating headline word)
- **Screenshot:** `docs/design-references/header-desktop.png` (below nav)
- **Interaction model:** time-driven (rotating headline word, two marquees)

## DOM Structure
```
<section> relative; padding-top compensates fixed 129px header; bg SVG centered top
  ├── absolute glow layer (two webp images side by side, full width, top 50px)
  ├── boxed content (max-width 1140px, centered, text-center)
  │   ├── rating row
  │   ├── h1 headline with rotating word
  │   ├── h6 subtitle
  │   └── buttons row
  ├── PayoutTicker (full-bleed marquee, boxed mask 1140px)
  └── FeaturePills marquee
```

## Computed Styles

### Section background
- backgroundImage: url(/images/fyfx-2026-bg-hero-02-1.svg); backgroundPosition: 50% 0%; backgroundRepeat: no-repeat
- Absolute overlay layer (z-0, behind content, pointer-events-none): top: 50px; full width; two images side-by-side filling 1440px:
  - `/images/fyfx-2026-bg-hero-04-convert-webp.webp` left half (rect x0 w704 h602)
  - `/images/fyfx-2026-bg-hero-03-convert-webp.webp` right half (rect x724 w704 h639)
- Section content top spacing: rating row sits at y≈230 (i.e. ~100px below 129px header → use padding-top ~100px after header offset)

### Rating row
- display flex; alignItems center; justifyContent center; gap 5px
- avatars image: `/images/fyfx-assets-frame-2147206109-x4.webp` 60×24
- Font Awesome style star or just text: "4.7/5 From 3,602 Customers" — fontSize 16px; fontWeight 400; lineHeight 16px; color rgb(167,173,190). The "4.7/5" part appears white/highlighted in screenshot — keep amount white-ish: render `<span class="text-white">4.7/5</span> From 3,602 Customers`

### Headline (h1-style, original uses h2)
- text: "For Traders Who <br/> Want to {RotatingWord}"
- fontSize: 58px; fontWeight: 700; lineHeight: 74px; textAlign: center; color white; margin: 8px 0 16px
- Rotating word: words ["Scale","Win","Succeed"]; colored with gradient: linear-gradient(rgb(76,117,225) 0%, rgb(33,81,242) 100%) applied as background-clip:text (computed color rgb(33,81,242))
- **Animation:** "slide-down" type — active word visible, inactive opacity 0 absolute. Implement: every ~2.5s swap to next word with a slide-down + fade transition (translateY(-50%)→0, opacity 0→1, ~0.5s ease). Wrapper is inline-block with fixed-ish width (auto ok), text-left.

### Subtitle
- tag h6; text: "Unlock Up to $6M in simulated funding, daily rewards, and industry-leading programs to power your breakthrough"
- fontSize: 18px; fontWeight: 400; lineHeight: 30px; color: rgb(167,173,190); textAlign: center; max-width ~600px centered (visually 2 lines)

### Buttons row (flex center, gap ~16px, margin-top ~24px)
1. "Start Challenge" → href "#challengeSelection"
   - fontSize 16px; fontWeight 500; lineHeight 16px; padding 16px 24px; color white
   - background: linear-gradient(rgb(76,117,225) 0%, rgb(33,81,242) 100%); borderRadius 99px
2. "Join Our Discord" → href https://discord.gg/EcwR4jTknZ (external)
   - fontSize 16px; fontWeight 500; padding 16px 24px; color white
   - backgroundColor rgba(34,80,239,0.2); border 0.8px solid rgba(34,80,239,0.2); borderRadius 99px
   - boxShadow: rgba(0,0,0,0.25) 0px 4px 16px 0px, rgba(34,80,239,0.15) 0px 2px 8px 0px, rgba(255,255,255,0.25) 0px 1px 0px 0px inset, rgba(255,255,255,0.1) 0px -1px 0px 0px inset

## PayoutTicker (sub-component, may live in same file)
- Wrapper: width 1140px (boxed, centered); overflow hidden; height 81.6px; margin-top ~50px
- Track: display flex; gap 9px; width auto (content); animation: `fyfx-marquee-card-scroll 50s linear infinite reverse` (keyframe already in globals.css: translateX(0→-50%))
- **Pause on hover:** track:hover { animation-play-state: paused }
- Duplicate the items array 2x for seamless loop (track translates -50%).
- Card item (each ~295×81.6):
  - display flex; alignItems center; gap 12px; padding 8px; borderRadius 10px;
  - backgroundColor rgba(34,80,239,0.2); border 0.8px solid rgba(34,80,239,0.3)
  - Left: content column: amount then name row
    - amount: fontSize 18px; fontWeight 700; color white; lineHeight 26px
    - name row: name fontSize 16px; fontWeight 500; white; + flag img 15×11 (flag svg from /images/)
  - Right: portrait img 72×62, objectFit cover (no border radius)
- Items (verbatim, in order):
  | amount | name | flag | img |
  | $250 | John Emerson Williams | us.svg | John-Emerson-Williams-300x215.jpg |
  | $128 | Ahmed Haytham | eg.svg | Ahmed-Haytham-300x215.jpg |
  | $1,063 | Alexander Eichmann | at.svg | Alexander-Eichmann-300x215.jpg |
  | $1,395 | Alexis Caner | tr.svg | Alexis-Caner-300x215.jpg |
  | $500 | Ali Haider Haider | iq.svg | Ali-Haider-Haider-300x215.jpg |
  | $2,750 | Anouar Bennani | fr.svg | Anouar-Bennani-300x215.jpg |
  | $5,235 | Łukasz Nowak | pl.svg | Lukasz-Nowak-300x215.jpg |
  | $500 | Hamza Bdirina | dz.svg | Hamza-Bdirina-300x215.jpg |
  | $4,756 | Kamaldeep Verma | in.svg | Kamaldeep-Verma-300x215.jpg |
  | $4,756 | Muhammad Umair | pk.svg | Muhammad-Umair-300x215.jpg |
- All images under `/images/`.

## FeaturePills marquee (below ticker, margin-top ~24px)
- Wrapper `.fyfx-marquee-wrapper`: width 1140px boxed; overflow hidden; height 45.6px
- Track: display flex; alignItems center; gap 16px; animation: `fyfx-marquee-scroll 30s linear infinite` (translateX 0→-50%); duplicate items 2x (or more to fill 2047px track)
- Pill item: display flex; alignItems center; gap 10px; padding 8px 16px 8px 8px;
  backgroundColor rgba(34,80,239,0.2); border 0.8px solid rgba(34,80,239,0.2); borderRadius 50px
  - icon: 28×28 circle, background rgb(45,77,224), borderRadius 50%, white check icon (✓) 16px centered
  - text: fontSize 16px; fontWeight 500; white
- Items (verbatim): "Payouts in 24 hours", "100% Refund", "No Consistency Rule", "Trusted since 2021", "$36M+ Rewards Paid" (note: screenshot also shows "Rewards Paid" — the unique set is these 5; loop them)

## Responsive Behavior
- **Desktop (1440px):** headline 58px/74px; two-column glow images
- **Mobile (390px):** headline scales down (~36-40px), buttons stack or shrink, ticker/pills keep marquee at full bleed width with smaller cards. Use the same component; clamp text with Tailwind responsive classes (text-4xl md:text-[58px] md:leading-[74px]).
- Breakpoint: ~1024px

## States & Behaviors
- Rotating word: time-driven, 2.5s interval, slide-down animation
- Ticker: 50s linear infinite REVERSE (moves right) + pause on hover
- Pills: 30s linear infinite (moves left)
