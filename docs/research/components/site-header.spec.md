# SiteHeader Specification

## Overview
- **Target file:** `src/components/SiteHeader.tsx` (client component — needs mobile menu + dropdown state)
- **Screenshot:** `docs/design-references/header-desktop.png` (top of image)
- **Interaction model:** static fixed header; hover-driven dropdown (Programs); click hamburger on mobile

## DOM Structure
```
<header> position: fixed; top: 0; left/right: 0; z-index: 99; display: flex; flex-direction: column
  ├── PromoBanner strip (full width)
  └── NavBar row (boxed 1140px, margin-top 10px)
```
NOTE: header is FIXED and page content starts underneath; total header height 129px desktop. No style change on scroll.

## Computed Styles (exact values from getComputedStyle)

### Promo banner strip
- height: 56px; backgroundColor: rgb(0, 0, 0); padding: 10px; overflow: hidden
- inner row: display flex, justifyContent center, alignItems center, padding: 7px 0 3px
- text: fontSize 16px; fontWeight 500; lineHeight 26px; textAlign center; color white
- Content (verbatim, single line, parts separated by spaces):
  - "ALL ACCOUNTS: 52% OFF" — color rgb(255,255,255)
  - "+ 90% Profit Split & 150% Refund Bonus" — color rgb(255,255,255)
  - "USE CODE: SUMMER50" — color rgb(122,151,247), bold (wrapped in `<strong>`), inline style text-decoration: underline, link href="/#pricing"
- Static at desktop (NOT animated).

### Nav bar (floating pill)
- outer container: max-width 1140px, centered (margin 0 auto), margin-top 10px
- pill: display flex; justify-content space-between; align-items center; gap 20px;
  padding: 7px; border-radius: 16px; border: 0.8px solid rgba(255,255,255,0.1);
  background: linear-gradient(270deg, rgba(34,80,239,0.2) 0%, rgba(34,80,239,0) 100%);
  backdrop-filter: blur(10px); height ~63px
- Left: logo `<img src="/images/fyfx-v5-logo.png">` width 192px height ~47px, links to "/"
- Middle: nav `<ul>` row, gap 20px, height 39px
- Right: CTA area, width ~169px

### Nav links (Home, Programs ▾, FAQs, About Us, Affiliate, Dashboard)
- fontSize: 16px; fontWeight: 400; padding: 8px 0; color: rgb(255,255,255)
- Active page link (Home): color rgb(122,151,247)
- "Programs" has a chevron-down caret and a dropdown
- "Dashboard" is a special pill `li`:
  - padding: 2px 16px 2px 4px; backgroundColor: rgba(34,80,239,0.2); borderRadius: 50px;
  - boxShadow: rgba(0,0,0,0.25) 0px 4px 16px 0px, rgba(34,80,239,0.15) 0px 2px 8px 0px, rgba(255,255,255,0.25) 0px 1px 0px 0px inset, rgba(255,255,255,0.1) 0px -1px 0px 0px inset
  - height 39px; contains a circular dashboard icon (use `/images/fyfx-assets-icon-menu-dashboard-2.svg`, ~32px) then text "Dashboard" (margin-left 16px... actually icon left, text margin-left 16px per computed: a has margin: 0 0 0 16px — render icon + 16px gap + label)
  - hover: backgroundColor rgba(33,81,242,0.15); link color stays white
  - href: https://app.fundyourfx.io

### Language selector (right of nav, left of CTA)
- Small pill: GB flag (use `https://cdn.weglot.com/flags/square/gb.svg` → skip remote; render a 🇬🇧 flag via downloaded asset NOT available — use simple "EN" text pill with flag emoji omitted) — SIMPLIFY: render a small rounded button with "EN" + chevron, fontSize 13px, textTransform capitalize. Static (no dropdown needed).

### CTA button "Start Challenge"
- href="/#challengeSelection"
- fontSize: 14px; fontWeight: 500; lineHeight: 14px; color white; padding: 16px 24px;
- background: linear-gradient(rgb(76,117,225) 0%, rgb(33,81,242) 100%); borderRadius: 999px
- hover: color stays white (no bg change)

## States & Behaviors

### Programs dropdown (hover/focus on desktop)
- **Trigger:** hover over "Programs" li
- Dropdown panel: backgroundColor rgb(7,16,48); borderRadius 12px; border 0.8px solid rgba(255,255,255,0.2); backdrop-filter blur(10px); positioned below the nav item
- Items (each `li.v5-fyfx-sub-menu`, padding 10px 12px, fontSize 14px):
  1. icon `/images/fyfx-assets-icon-menu-1-step-evaluation.svg` — title "1-Step Evaluation" — desc "Pass once, get funded faster" — href /program-1-step-evaluation/
  2. icon `/images/fyfx-assets-icon-menu-2-step-evaluation.svg` — "2-Step Evaluation" — "Prove skill, unlock bigger capital" — /program-2-step-evaluation/
  3. icon `/images/fyfx-assets-icon-menu-instant-funding.svg` — "Instant Funding" — "Skip steps, start earning today" — /program-instant-funding/
  4. icon `/images/fyfx-assets-icon-menu-10x-quest.svg` — "10X Quest" — "Hit 1% profit, unlock a 10x reward" — /program-10x-quest/
- Item layout: icon left (~40px), title (white, 14px) above desc (muted, smaller)
- **Hover state per item:** background rgba(33,81,242,0.15) (`li:has(a:hover)`)
- Open/close: simple visibility on hover (group-hover), with a short opacity transition (~0.2s)

## Responsive Behavior
- **Desktop (≥1025px):** as above
- **Mobile/Tablet (<1025px):** banner text shrinks (one line, may truncate; keep 12px font); nav pill shows logo + hamburger button (right). Clicking hamburger toggles a full-width dropdown panel (bg rgb(7,16,48), border like dropdown) listing all nav links stacked + Start Challenge button. Keep simple useState toggle.
- Mobile banner uses same text content.

## Assets
- `/images/fyfx-v5-logo.png` (logo, 192×47 display)
- `/images/fyfx-assets-icon-menu-*.svg` (5 menu icons incl. dashboard)
- ChevronDown icon from `src/components/icons.tsx` (or inline simple chevron SVG)

## Text Content (verbatim)
- Banner: "ALL ACCOUNTS: 52% OFF + 90% Profit Split & 150% Refund Bonus USE CODE: SUMMER50"
- Nav: Home (/), Programs (dropdown), FAQs (/faqs/), About Us (/about/), Affiliate (/affiliate/), Dashboard (https://app.fundyourfx.io)
- CTA: "Start Challenge"
