# Page Topology — fundyourfx.io (homepage)

Source: WordPress + Elementor. Body bg `rgb(0,2,15)`, text white, font "Rethink Sans".
Page height @1440px: ~12,291px. @390px: ~15,656px.

## Fixed/overlay layers
- **Header** (`header.elementor-location-header`) — `position: fixed; top: 0`, height 129px total, z-index above content. Static (no scroll-state style change). Contains: promo marquee banner (top strip) + main nav bar.
- **Crisp chat bubble** (bottom-right) — third-party, OUT OF SCOPE.
- **Giveaway popup** (Elementor popup, "READY TO WIN A $100K CHALLENGE?") — appears as overlay; SKIP (marketing popup, not core page).

## Flow sections (top → bottom, desktop offsets @1440)

| # | Section | Component | Top | Height | Interaction model |
|---|---------|-----------|-----|--------|-------------------|
| 1 | Header + promo banner | `SiteHeader` | 0 | 129 | static + marquee banner (translateX loop); dropdown menus on hover; mobile hamburger |
| 2 | Hero | `HeroSection` | 129 | 497 | time-driven rotating headline word ("Scale/Win/Succeed"); static layout; bg SVG + webp glow layers |
| 3 | Payout ticker | `PayoutTicker` | 469 | 147 | time-driven marquee (translateX -50% loop, pause on hover) |
| 4 | How to Get Started | `StepsSection` | 666 | 498 | static, 3 step cards |
| 5 | Programs pricing | `ProgramsSection` | 1164 | 1025 | click-driven nested tabs: program type (1-Step/2-Step/Instant Funding/10X Quest) → sub-variant (Classic/Pay After Pass) → account size pills ($5K–$200K); countdown timer (time-driven); Phase 1/Funded toggles inside cards |
| 6 | Built for Serious Traders | `TrustedSection` | 2190 | 701 | static feature cards w/ hover light effects |
| 7 | Video Testimonials | `VideoTestimonialsSection` | 2891 | 762 | hover reveals description + play button; click opens video (lightbox) |
| 8 | Latest Trader Interviews | `InterviewsSection` | 3652 | 414 | swiper carousel (horizontal) |
| 9 | What Makes Us Stand Out | `WhyUsSection` | 4066 | 746 | static; layered bg images left/right |
| 10 | Proven Tools | `ToolsSection` | 4812 | 476 | static cards (MatchTrader, MT5, TradingView, AI Coach icons) |
| 11 | About / Who We Are | `AboutSection` | 5288 | 893 | static + award images |
| 12 | Numbers/Stats + brand logos | `StatsSection` | 6181 | 548 | counters (count-up on view), brand logo row |
| 13 | Comparison table | `ComparisonSection` | 6729 | 1055 | static comparison FYFX vs Other Prop Firms |
| 14 | New 55% OFF CTA | `OfferBanner` | 7784 | 219 | static promo strip |
| 15 | Funding Path | `FundingPathSection` | 8003 | 679 | static cards |
| 16 | Trustpilot heading + reviews | `TrustpilotSection` | 8681 | 230+ | swiper review carousel |
| 17 | Why Traders Love FYFX | `WhyLoveSection` | 8911 | 870 | static feature grid |
| 18 | Trading Platform / TradingView | `PlatformSection` | 9782 | 624 | static; CTA "Ready to see the best spreads in action?" |
| 19 | FAQ | `FaqSection` | 10405 | 808 | click accordion (5 details elements) |
| 20 | Start Your Journey CTA | `JourneySection` | 11213 | 326 | static CTA |
| 21 | Footer | `SiteFooter` | 11539 | 733 | newsletter form, link columns, social, disclaimers |

## Layout
- Content containers: Elementor boxed containers, max-width ~1140px typical (verify per section).
- `v5-faded-edges` class on several sections — faded gradient edges treatment.
- Z-layers: header (fixed) > popups > content.
