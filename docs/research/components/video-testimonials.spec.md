# VideoTestimonialsSection Specification
- **Target:** `src/components/VideoTestimonialsSection.tsx` (client — marquee + hover reveal)
- **Interaction model:** time-driven marquee row + hover reveals quote/play

## Header (centered)
- Eyebrow pill "Testimonials"; h2 "Video Testimonials" (42px/58px gradient-text); sub "Watch genuine video testimonials from real traders who are succeeding and growing with us." (18px/30px muted)

## Marquee row (full width, v5-faded-edges; overflow hidden; cards 273×442, gap 20px; animation like payout ticker ~60s linear infinite, pause on hover)
Card (273×441.6, rounded-2xl, border 0.8px rgba(255,255,255,0.1), overflow hidden, relative):
- bg image = trader cover (`/images/<name>.webp`) cover center
- Top-left badge: "Verified User" (shield icon VideoVerifiedShieldIcon, 14px) small pill dark bg
- Top-right: duration "0:42"
- Quote (16px white, hidden by default; on hover: opacity 1 + translate up, transition 300ms) — `.v5-video-testimonial-description`
- Hover also reveals a circular play button (center)
- Bottom: name (16px w600 white), amount (24px w700, light blue), "N Payouts" badge (blue pill)

## Cards data (verbatim; img in /images/)
1. Hammad-2.webp | “No limit on trade or daily drawdown, it makes my trading life relaxed.” | Hammad | $950 | 2 Payouts
2. Thomas.webp | “FundYourFX not hiding any rules, and it is really important for me.” | Thomas | $3,670 | 2 Payouts
3. Tony.webp | “Payouts is very important for me. FundYourFX has very fast payouts!” | Tony | $16,490 | 15 Payouts
4. Jesse.webp | “The rules on FundYourFX are great rules because it helps me become a better trader.” | Jesse | $52,950 | 11 Payouts
5. fyfx-assets-v5-video-testimonials-ahmed.webp | “The first thing that made me moving to FundYourFX was that The Rules. The Rules are very Trader Friendly!” | Ahmed | $1,189 | 4 Payouts
6. Hammad.webp | “Consistent make my trading life easy and I can see a positive future!” | Hammad | $950 | 2 Payouts
7. Andrew.webp | “I started very slow, but the trading is smoother than I imagine!” | Andrew | $37,873 | 8 Payouts
8. Brant.webp | “Cool thing about FundYourFX is they have no max daily drawdown!” | Brant | $2,549 | 3 Payouts
9. Flavius.webp | “Other traditional firms are having a consistency rule but FundYourFX doesn’t!” | Jesse→(use Flavius) | $723 | 3 Payouts
(NOTE: card 9 quote on site is “So many prop firm are very expensive compare to FundYourFX.” for Flavius $723 3 Payouts; card with “Other traditional firms…” belongs to Jesse duplicate — use Flavius version.)
