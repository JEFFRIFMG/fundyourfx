# Wave 2 Section Specs — FundingPath, Trustpilot, WhyLove, Platform, FAQ, Journey, Footer

(Shared design vocabulary: see wave1-sections.spec.md)

## FundingPathSection (`src/components/FundingPathSection.tsx`, client — 4 click tabs)
- Header: eyebrow "Why Us", h2 "A Funding Path for Every Trader" ("Every Trader" in blue rgb(122,151,247) instead of full gradient), sub "From instant simulated access to structured evaluation pathways and high-growth challenges, choose the program that fits the way you trade."
- Tab pills row (centered, glass container rounded-full p-1): 1-Step / 2-Step / Instant Funding / 10X Quest; active = gradient pill rounded-full; inactive = transparent text-white
- Panel (CARD p-8, 2-col): LEFT: title 22px w700 + desc muted + "Get Funded" gradient btn → #challengeSelection; RIGHT: checklist (FundingPathCheckCircleIcon or check-circle, blue) items
- Panels:
  1. "1-Step Challenge" | "A streamlined evaluation for traders who prefer a quick, straightforward path to funding without unnecessary obstacles." | [Only one phase to complete, No consistency rule, Fair and reachable profit target, Daily Reward Requests, Start with just $9]
  2. "2-Step Challenge" | "A structured evaluation for traders who appreciate a classic challenge format with flexible rules and scalable payouts." | [Two-phase evaluation with clear objectives, No consistency rule, Generous drawdown, Unlimited trading days, Our trader's favorite]
  3. "Instant Funding" | "For traders who want to skip the evaluation and start trading funded capital immediately." | [Skip evaluations no waiting, No consistency rule, Same-day payouts available, Up to 95% payout share, Start with just $47]
  4. "10X Quest" | "Our signature growth program, designed for ambitious traders ready to amplify their capital in record time." | [10x your investment in 10 days, Hit an easy target get paid a fixed reward, Fast-paced gamified challenge experience, Entry costs kept intentionally low, Revolutionary & unique 1-of-1 program]

## TrustpilotSection (`src/components/TrustpilotSection.tsx`, marquee of review cards)
- Header: eyebrow "Testimonials", h2 "What Our Traders Say About Us"
- Marquee (slow ~70s, pause hover, fade mask): review cards (~360px, CARD p-6): 5 yellow-green stars row (★ Trustpilot green #00B67A squares), title bold white, body 14-15px muted (clamp 5 lines), author + date muted small
- Reviews (name | date | title | body):
  1. Lakshith | 3 May 2026 | Exceptional service and platform | Customer service is outstanding, especially Ika, who went above and beyond to ensure all my questions were answered promptly and clearly. The platform is also very reliable and user-friendly, making the entire experience smooth and hassle-free. Highly recommended!
  2. KHALED MUHAMMAD | 21 April 2026 | Reliable and rewarding experience | Their consistency is impressive! I've been trading with them for a few months, and my journey has been nothing short of excellent. After successfully passing their challenge by adhering to their rules and policies, I have received multiple payouts without any issues. This firm truly stands by their traders and demonstrates loyalty.
  3. Adeyemi Gbadamosi | 24 March 2026 | Breach email after passing the 10x challenge but later resolved | After passing the 10x challenge, instead of receiving congratulatory message and how to claim my winnings, the system erroneously sent me a breach email. I emailed support, where IKA who attended to me was polite and responsive to my queries. My account details were requested which I provided, they looked into the matter and after a week, it was resolved and my winning were sent to me eventually.
  4. CY | 20 February 2026 | User-friendly platform, great experience | After purchasing the $50K 2-step challenge on 19 Feb 2026, I discovered that FYFX uses a different platform than MT5, which I was more familiar with. However, after testing with small lot trades, I found the platform to be very intuitive and user-friendly. So far, the experience has been great, and I'm optimistic about completing the challenge successfully.
  5. Kingsley Ihedigbo Uche | 21 January 2026 | I recommend FundYourFX Prop Firm | I have had various ugly experiences with different Prop Firms but coming to FundYourFX is such a blessing and reliving. I selected 10X Quest because the rules suit me very well. Although no system is 100% efficient, I can rate the customer service and the firm in general 95%. Very responsive customer service.
  6. Nhut Le | 10 January 2026 | IKA provides very dedicated support | IKA provides very dedicated support. Although the payments can be a bit slow, they are still reliable and always pay out.
  7. Dan | 5 December 2025 | ANN was Awsome | ANN was my Agent, she was easy to talk too and provided me with the information I was looking for
  8. Sérgio Cruz | 23 September 2025 | Great company | Great company, the people on chat answer very quickly..The company pay for traders, they payd me all money.. is great company
  9. Noman Khan | 29 August 2025 | Customer Support | Customer support is truly amazing, responded well on time ang got the answers which i was looking for. No hidden rules, Transparency at its best.
  10. 片瀬順一 | 20 August 2025 | Good support | Natasha from support was very responsive and professional, which was greatly appreciated.

## WhyLoveSection (`src/components/WhyLoveSection.tsx`, two-row marquee)
- Header: eyebrow "The Prop Firm Traders Trust", h2 "Why Traders Love FYFX?", sub "Everything other firms took away. We kept it. Then made it better"
- Two marquee rows (row1 normal direction 40s, row2 reverse 40s, pause hover, fade mask), cards (CARD ~330px p-5, icon + title 18px w700 + desc muted):
  Icons from icons.tsx (Faq* set): FaqNoConsistencyRulesIcon, FaqRewardSplitIcon, FaqUnlimitedTradingDaysIcon, FaqTrustedSince2021Icon, FaqUpTo6mFundingIcon, Faq24hRewardOnDemandIcon, FaqNewsEaAllowedIcon, FaqOneFreeResetIcon
- Items: No Consistency Rules / Trade freely without strict consistency requirements. | Up To 100% Reward Split / Keep up to 100% of your rewards. | Unlimited Trading Days / Trade at your own pace without time pressure. | Trusted Since 2021 / Trade with a prop firm trusted by traders worldwide. | Up To $6m Funding / Scale up with access to larger simulated capital. | 24h Reward On-demand / Get your rewards processed quickly. | News & EA Allowed / Trade with more freedom and flexibility. | One Free Reset If You Fail / Get a free second chance after your first reward. (Row1 = items 1-4 looped, Row2 = items 5-8 looped)

## PlatformSection (`src/components/PlatformSection.tsx`, static)
- bg image /images/fyfx-assets-demo-account-bg-2147205666.webp (CARD rounded-3xl overflow-hidden p-10, 2-col)
- LEFT: h2 "Trading Platform Partnered with TradingView" (36px w700, "TradingView" blue), sub "Our partnership with Match Trade and TradingView positions us as a trustworthy and trader-friendly prop firm in the industry.", then h3 "Ready to see the best spreads in action?" (20px w600), p "Use the login details on the right to access the server and experience ultra-tight spreads for yourself. Start trading smarter and keep more of your profits!"
- RIGHT (CARD p-6): rows label/value with copy affordance: Login ID = mt@fundyourfx.com, Password = &&FWcKeFfT15, Server = MatchTrade FundYourFX; below "Open Match Trade" gradient btn (external https://platform.fundyourfx.io or # — use "#", rel nofollow)

## FaqSection (`src/components/FaqSection.tsx`, client accordion or native details)
- Header: eyebrow "FAQ's", h2 "Frequently Asked Questions", sub "Answers to common questions about our services, processes, and what sets us apart."
- 5 native `<details>` (border 0.8px rgba(255,255,255,0.2), rounded-lg, mb-4; summary 16px w500 white p-[16px_24px], custom +/- markers via AccordionPlusIcon/AccordionMinusIcon or CSS; answer p px-6 pb-4 text muted 16px/26px)
- Q&A: see extraction (verbatim, 5 items: What is FundYourFX?, Are there any countries where trading is restricted?, What type of account do we trade with?, How does FundYourFX make money?, What is the legal relationship between the trader and FundYourFX?)

## JourneySection (`src/components/JourneySection.tsx`, static CTA)
- Banner (boxed, rounded-3xl, bg /images/fyfx-asset-cta-banner-Homepage.webp cover, p-12, centered):
- h2 "Start Your Journey!" (42px gradient or white), sub "Trade with the best conditions. Join 220,000+ traders from over 160 countries."
- Mini pills row: "Daily Rewards" "Start with $9" "Trusted since 2021" (glass pills, check icons)
- Buttons: "Start Challenge" gradient → #challengeSelection; "Join Our Discord" glass → https://discord.gg/EcwR4jTknZ

## SiteFooter (`src/components/SiteFooter.tsx`, static + newsletter form)
- Boxed footer, 5-col grid: brand col (logo, "4.7/5 From 3,602 Customers" + stars, social icons from icons.tsx Social*: Facebook, Instagram, Youtube, Linkedin, X, Discord with hrefs as extracted, all rel="nofollow noopener noreferrer" target _blank), newsletter ("Subscribe to our newsletter" label, email input rounded-full bg-white/5 border white/10 + Submit button gradient; teal hover #13E0B3 noted in behaviors)
- Link columns: Main [Home /, Growth Plan /growth-plan/, Programs /#challengeSelection, Dashboard https://app.fundyourfx.io/, About Us /about/] | Resources [Blog & Trading Guides /blog/, FAQs & Helpdesk /faqs/, Charity Program /charity-program/] | Partnership [Affiliate Program /affiliate, Investor Relations /investor-relations/, White Label Solution /whitelabel-solutions/]
- Headings 16px w700 white; links 16px rgb(167,173,190) hover white, stacked gap-3
- Disclaimers (12-13px rgb(105,114,125), leading relaxed, two paragraphs verbatim — see extraction) + "FYFX Capital LTD.- Hong Kong Registrered company number : 75280952-000" + divider + "© 2026 FundYourFX • All rights reserved"
