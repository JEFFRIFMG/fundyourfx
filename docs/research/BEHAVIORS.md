# Behaviors — fundyourfx.io

## Global
- **No smooth-scroll library** (no Lenis/Locomotive). Native scrolling.
- **Header**: `position: fixed; top: 0`. NO style change on scroll (verified: identical computed styles at scrollY 0 and 400). transition exists (`background .3s, border .3s, box-shadow .3s, transform .4s`) but values never change.
- **No entrance animations** detected (0 `.elementor-invisible` elements after load).
- Fonts: "Rethink Sans" everywhere (Google Font, loaded via bunny.net). Font Awesome 5 Free for icons (stars etc.).

## Keyframes (extract verbatim)
```css
@keyframes fyfx-marquee { 0% { transform: translateY(0); } 100% { transform: translateY(var(--fyfx-marquee-end,-50%)); } }
@keyframes fyfx-marquee-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
@keyframes fyfx-marquee-card-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
@keyframes fyfxPulse { 0%,80%,100% { transform: scale(.6); opacity:.4; } 40% { transform: scale(1); opacity:1; } }
```

## Marquees (time-driven)
- **Promo banner** (header top strip): horizontal marquee of banner image, `fyfx-marquee-scroll` loop.
- **Payout ticker** (below hero): `.fyfx-marquee-card-track.fyfx-card-pause-hover` — translateX -50% loop; `:hover { animation-play-state: paused }`. Items: portrait photo + amount + name + country flag.

## Carousels
- 10 swiper instances: trader interviews row, Trustpilot reviews, brand logos (verify each section).

## Pricing section (click-driven, nested state)
- Level 1 tabs: 1-Step / 2-Step / Instant Funding / 10X Quest (Elementor nested tabs `.e-n-tab-title`).
- Level 2 (within 1-Step): "1-Step Classic (Most popular)" / "1-Step Pay After Pass".
- Level 3: account size pills $5K $10K $25K $50K $100K $200K.
- Inside cards: "Phase 1" / "Funded" toggle buttons.
- Active tab text color: `rgb(10, 132, 255)`. Tab transitions disabled (`transition: none !important`).
- Countdown timer "🔥 Offer ends in 02 D 12 H 56 M" — time-driven, live countdown.

## Hover states (key rules)
- `.fyfx-marquee-card-track:hover` → `animation-play-state: paused`
- `.v5-video-testimonials:hover .v5-video-testimonial-description, ...-play-button` → `opacity:1; visibility:visible; transform:...` (reveal on hover)
- `.fyfx-dropdown-menu a:hover` → `background: rgba(76,117,225,0.18); color: rgb(76,117,225)`
- `li.v5-fyfx-sub-menu:has(a:hover)` → `background-color: rgba(33,81,242,0.15)`
- `li.v5-dashboard-menu:hover` → `background-color: rgba(33,81,242,0.15)`; link text/fill white
- `.form-subscribe .elementor-button:hover` → `background: rgb(19,224,179); box-shadow: 0 0 10px rgba(19,224,179,.8)`
- Header CTA `.elementor-button:hover` → color stays white (bg varies per button, extract per section)

## FAQ
- 5 native `<details>` elements — click accordion.

## Hero headline
- Rotating word animation ("Scale" / "Win" / "Succeed") — Elementor animated headline widget (time-driven). Extract exact words + style during hero extraction.

## Stats section
- Counter widgets ("+1M In Payouts", "1+ Active Countries", "1h Guaranteed..." ) — Elementor counters, count up when scrolled into view.

## Design tokens (from computed styles)
- bg page: `rgb(0,2,15)` (#00020F)
- text: white; muted: `rgb(167,173,190)`; secondary muted: `rgb(178,178,178)`; slate: `rgb(105,114,125)`
- primary blue: `rgb(33,81,242)` (#2151F2); link blue: `rgb(122,151,247)`; accent blue: `rgb(10,132,255)`; deep blue: `rgb(15,44,149)`
- primary alpha fills: `rgba(34,80,239,0.1/0.2/0.3)`
- borders: `rgba(255,255,255,0.1/0.12/0.2/0.3)`
- success/teal (newsletter hover): `rgb(19,224,179)`
- Gradients:
  - button: `linear-gradient(rgb(76,117,225) 0%, rgb(33,81,242) 100%)` and `linear-gradient(rgb(76,117,255) 0%, rgb(26,79,255) 100%)`
  - text shimmer: `linear-gradient(to right, #fff 10%, rgb(122,151,247) 50%, #fff 90%)`
  - section glow: `radial-gradient(at 50% 100%, rgb(15,44,149) 0%, rgba(34,80,239,0) 66%)`
  - fade: `linear-gradient(rgb(0,4,31) 0%, rgba(0,4,31,0.5) 100%)`

## Typography defaults
- h4: 24px/34px w700; h5: 20px/30px w600; h6: 18px/30px w400 muted
- p: 16px/26px w500 white; small label h2 (eyebrow): 16px w400 `rgb(167,173,190)`
- buttons: 16px w700 / 14px w500
