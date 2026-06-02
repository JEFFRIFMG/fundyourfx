// Generates src/components/icons.tsx from docs/research/svgs-raw.json
// Each unique SVG becomes a named React component (PascalCase, ...Icon).
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "docs", "research", "svgs-raw.json");
const OUT = path.join(ROOT, "src", "components", "icons.tsx");

// The file is a JSON-stringified array (double-encoded). Parse until we get an array.
function loadRecords() {
  let data = JSON.parse(fs.readFileSync(SRC, "utf8"));
  while (typeof data === "string") data = JSON.parse(data);
  return data;
}

// ---- attribute name conversions (kebab/colon -> camelCase JSX) ----
const ATTR_MAP = {
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-miterlimit": "strokeMiterlimit",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-opacity": "strokeOpacity",
  "fill-opacity": "fillOpacity",
  "clip-path": "clipPath",
  "clip-rule": "clipRule",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  "xlink:href": "xlinkHref",
  "xmlns:xlink": "xmlnsXlink",
  "xml:space": "xmlSpace",
  "color-interpolation-filters": "colorInterpolationFilters",
  "flood-color": "floodColor",
  "flood-opacity": "floodOpacity",
  "stop-color": "stopColor",
  "font-family": "fontFamily",
  "font-size": "fontSize",
  "font-weight": "fontWeight",
  "font-style": "fontStyle",
  "letter-spacing": "letterSpacing",
  "text-anchor": "textAnchor",
  "dominant-baseline": "dominantBaseline",
  "baseline-shift": "baselineShift",
  "paint-order": "paintOrder",
  "vector-effect": "vectorEffect",
  "shape-rendering": "shapeRendering",
  "marker-end": "markerEnd",
  "marker-start": "markerStart",
  "marker-mid": "markerMid",
  "enable-background": "enableBackground",
  "gradientUnits": "gradientUnits",
  "gradientTransform": "gradientTransform",
};

function jsxAttrName(name) {
  // data-* and aria-* stay hyphenated in JSX
  if (/^(data|aria)-/.test(name)) return name;
  if (ATTR_MAP[name]) return ATTR_MAP[name];
  // generic: keep known camelCase SVG attrs, convert any remaining kebab to camel
  if (name.includes("-")) {
    return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
  return name;
}

// Strict-enum SVG presentation attributes that React types narrowly.
// Font Awesome emits placeholder value "none" on these (on <g>/<svg>), which
// is not a valid React value and is also a no-op, so drop those.
const STRICT_ENUM_ATTRS = new Set([
  "text-anchor",
  "dominant-baseline",
  "font-family",
  "font-weight",
  "font-size",
  "font-style",
]);

// ---- style string -> JSX object literal ----
function styleToObject(value) {
  const decls = value
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  const pairs = [];
  for (const decl of decls) {
    const idx = decl.indexOf(":");
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim();
    const val = decl.slice(idx + 1).trim();
    const key = prop.startsWith("--")
      ? prop
      : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const keyOut = /^[a-zA-Z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
    pairs.push(`${keyOut}: ${JSON.stringify(val)}`);
  }
  return `{{ ${pairs.join(", ")} }}`;
}

// ---- minimal SVG/HTML tokenizer ----
// Parses a string of one or more sibling elements into a tree.
const VOID_TAGS = new Set([
  "path", "circle", "rect", "line", "polyline", "polygon", "ellipse",
  "stop", "use", "image", "feGaussianBlur", "feOffset", "feColorMatrix",
  "feBlend", "feFlood", "feComposite", "feMerge", "feMergeNode", "br",
]);

function parseAttrs(str) {
  const attrs = [];
  const re = /([:\w-]+)\s*=\s*("([^"]*)"|'([^']*)')|([:\w-]+)/g;
  let m;
  while ((m = re.exec(str))) {
    if (m[1]) {
      attrs.push({ name: m[1], value: m[3] !== undefined ? m[3] : m[4] });
    } else if (m[5]) {
      attrs.push({ name: m[5], value: true });
    }
  }
  return attrs;
}

function parseNodes(html) {
  const nodes = [];
  const stack = [{ children: nodes }];
  const tagRe = /<\/?([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;

  let last = 0;
  let m;
  while ((m = tagRe.exec(html))) {
    const text = html.slice(last, m.index);
    if (text.trim()) {
      stack[stack.length - 1].children.push({ type: "text", value: text });
    }
    last = tagRe.lastIndex;

    const full = m[0];
    const tag = m[1];
    const attrStr = m[2] || "";
    const selfClose = m[3] === "/" || VOID_TAGS.has(tag);
    const isClose = full.startsWith("</");

    if (isClose) {
      // pop to matching
      for (let s = stack.length - 1; s > 0; s--) {
        if (stack[s].tag === tag) {
          stack.length = s;
          break;
        }
      }
      continue;
    }

    const node = {
      type: "element",
      tag,
      attrs: parseAttrs(attrStr),
      children: [],
    };
    stack[stack.length - 1].children.push(node);
    if (!selfClose) {
      stack.push(node);
    }
  }
  const tail = html.slice(last);
  if (tail.trim()) {
    stack[0].children.push({ type: "text", value: tail });
  }
  return nodes;
}

// ---- id namespacing ----
function collectIds(node, ids) {
  if (node.type !== "element") return;
  for (const a of node.attrs) {
    if (a.name === "id" && typeof a.value === "string") ids.add(a.value);
  }
  for (const c of node.children) collectIds(c, ids);
}

function namespaceValue(value, ids, prefix) {
  let out = value;
  for (const id of ids) {
    // url(#id) and #id references
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`url\\(#${esc}\\)`, "g"), `url(#${prefix}-${id})`);
    out = out.replace(new RegExp(`url\\('#${esc}'\\)`, "g"), `url('#${prefix}-${id}')`);
  }
  return out;
}

// ---- render node tree to JSX ----
const SKIP_ATTRS = new Set(["class", "width", "height"]);

function renderAttrs(node, ids, prefix, isRoot) {
  const parts = [];
  for (const a of node.attrs) {
    let name = a.name;
    if (SKIP_ATTRS.has(name)) continue;
    // drop placeholder "none" on strict-enum presentation attrs (Font Awesome noise)
    if (STRICT_ENUM_ATTRS.has(name) && a.value === "none") continue;
    if (isRoot && (name === "xmlns" || name === "xmlns:xlink")) {
      // keep xmlns on root for validity but React tolerates it; keep it.
    }
    const value = a.value;

    if (name === "id" && typeof value === "string") {
      parts.push(`id="${prefix}-${value}"`);
      continue;
    }
    if (name === "style" && typeof value === "string") {
      parts.push(`style=${styleToObject(value)}`);
      continue;
    }
    const jsxName = jsxAttrName(name);
    if (value === true) {
      parts.push(jsxName);
      continue;
    }
    let v = value;
    // namespace id references (url(#..), href="#..", xlink:href="#..")
    if (/url\(#|^#/.test(v) || name === "href" || name === "xlink:href" || name === "clip-path" || name === "fill" || name === "mask" || name === "filter" || name === "stroke") {
      v = namespaceValue(v, ids, prefix);
      if ((name === "href" || name === "xlink:href") && v.startsWith("#")) {
        v = `#${prefix}-${v.slice(1)}`;
      }
    }
    parts.push(`${jsxName}=${JSON.stringify(v)}`);
  }
  return parts;
}

function renderNode(node, ids, prefix, indent, isRoot, propsSpread) {
  const pad = "  ".repeat(indent);
  if (node.type === "text") {
    const t = node.value.trim();
    return t ? `${pad}{${JSON.stringify(t)}}` : "";
  }
  const attrParts = renderAttrs(node, ids, prefix, isRoot);
  if (isRoot && propsSpread) attrParts.push("{...props}");

  const tag = node.tag;
  const children = node.children
    .map((c) => renderNode(c, ids, prefix, indent + 1, false, false))
    .filter(Boolean);

  const attrStr = attrParts.length ? " " + attrParts.join(" ") : "";
  if (children.length === 0) {
    return `${pad}<${tag}${attrStr} />`;
  }
  // if attrs are many, break them
  return `${pad}<${tag}${attrStr}>\n${children.join("\n")}\n${pad}</${tag}>`;
}

// ---- naming ----
function pascal(str) {
  return str
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");
}

function faName(html) {
  // Font Awesome via data-icon or class fa-xxx
  const di = html.match(/data-icon="([^"]+)"/);
  if (di) return pascal(di[1]) + "Icon";
  const fa = html.match(/fa-([a-z0-9-]+)/);
  if (fa) return pascal(fa[1]) + "Icon";
  return null;
}

// Curated names by record index, derived from inspecting each SVG's paths,
// sectionClass, and nearText. Keyed to the order of records in svgs-raw.json.
const NAME_BY_INDEX = {
  0: "MenuHamburgerIcon", // header menu toggle (three lines)
  1: "StarRatingIcon", // hero "4.7/5 From 3,602 Customers" star
  2: "Step1ChoosePlanIcon", // step box: choose funding plan
  3: "Step2TradeEarnIcon", // step box: trade & earn rewards
  4: "Step3GetPaidIcon", // step box: get paid fast
  5: "ChallengeBadgeCircleIcon", // challenge section circular badge (Layer_2)
  6: "ChevronDownIcon", // challenge tab/select chevron
  7: "ChallengeBadgeRingIcon", // challenge section badge (Layer_5)
  8: "ChallengeLightningIcon", // challenge instant-funding lightning bolt (Layer_8)
  9: "ChallengeQuestIcon", // challenge 10X Quest badge (Layer_10)
  10: "AngleDownIcon", // Font Awesome fa-angle-down caret
  11: "VideoVerifiedShieldIcon", // video testimonials "Verified User" shield/badge
  12: "VideoPayoutCardIcon", // video testimonial payout card/ID
  13: "FeatureTrustedSince2021ImageIcon", // carousel: trusted since 2021 (raster pattern)
  14: "Feature24hDailyRewardsImageIcon", // carousel: 24h daily rewards (raster)
  15: "FeatureNoConsistencyRulesImageIcon", // carousel: no consistency rules (raster)
  16: "FeatureStaticDrawdownImageIcon", // carousel: static drawdown (raster)
  17: "FeatureTotalRewardsImageIcon", // carousel: $36m+ total rewards (raster)
  18: "FeatureBestConditionsImageIcon", // carousel: awarded best conditions (raster)
  19: "ProptradeTradingViewIcon", // proptrade box: TradingView mark
  20: "ButtonChevronRightIcon", // CTA "About Us" button chevron
  21: "FadeGradientBadgeImageIcon", // fade-gradient-left badge (raster)
  22: "CopyDuplicateIcon", // glass-effect "Copy Code" duplicate squares
  23: "FundingPathCheckCircleIcon", // funding path: filled check circle
  24: "FaqNoConsistencyRulesIcon", // faq feature: no consistency rules
  25: "FaqRewardSplitIcon", // faq feature: up to 100% reward split
  26: "FaqUnlimitedTradingDaysIcon", // faq feature: unlimited trading days
  27: "FaqTrustedSince2021Icon", // faq feature: trusted since 2021
  28: "FaqUpTo6mFundingIcon", // faq feature: up to $6m funding
  29: "Faq24hRewardOnDemandIcon", // faq feature: 24h reward on-demand
  30: "FaqNewsEaAllowedIcon", // faq feature: news & EA allowed
  31: "FaqOneFreeResetIcon", // faq feature: one free reset
  32: "CarouselOneFreeResetIcon", // carousel variant: one free reset
  33: "CarouselNoConsistencyRulesIcon", // carousel variant: no consistency rules
  34: "CarouselRewardSplitIcon", // carousel variant: up to 100% reward split
  35: "CarouselUnlimitedTradingDaysIcon", // carousel variant: unlimited trading days
  36: "CarouselTrustedSince2021Icon", // carousel variant: trusted since 2021
  37: "CarouselUpTo6mFundingIcon", // carousel variant: up to $6m funding
  38: "Carousel24hRewardOnDemandIcon", // carousel variant: 24h reward on-demand
  39: "CarouselNewsEaAllowedIcon", // carousel variant: news & EA allowed
  40: "CopyLoginIdIcon", // copy-button: copy login ID (overlapping rects)
  41: "AccordionMinusIcon", // faq accordion collapse (minus bar)
  42: "AccordionPlusIcon", // faq accordion expand (plus)
  43: "QuestionMarkCircleIcon", // faq-wrap "Still Have a Question" help circle
  44: "SocialFacebookIcon", // footer social: Facebook
  45: "SocialInstagramIcon", // footer social: Instagram
  46: "SocialYoutubeIcon", // footer social: YouTube
  47: "SocialLinkedinIcon", // footer social: LinkedIn
  48: "SocialXIcon", // footer social: X / Twitter
  49: "SocialDiscordIcon", // footer social: Discord
  50: "CheckCircleFilledIcon", // standalone blue filled check circle
};

function deriveName(rec, idx, usedNames) {
  const { sectionClass = "", widgetId = "", nearText = "", html = "" } = rec;

  let base = NAME_BY_INDEX[idx];

  if (!base) {
    base = faName(html);
  }

  if (!base) {
    const sec = sectionClass.replace(/^fyfx-(branding-)?v5-/, "").replace(/-section$/, "");
    const near = (nearText || "").slice(0, 30);
    base = sec ? pascal(sec) + pascal(near) + "Icon" : "";
  }

  if (!base || base === "Icon") {
    base = "Icon" + (widgetId || "X" + idx);
    base = pascal(base);
  }
  if (!/Icon$/.test(base)) base += "Icon";

  // ensure valid identifier start
  if (/^[0-9]/.test(base)) base = "Icon" + base;

  // de-dup
  let name = base;
  let n = 2;
  while (usedNames.has(name)) {
    name = base.replace(/Icon$/, "") + n + "Icon";
    n++;
  }
  usedNames.add(name);
  return name;
}

// ---- dedupe by html content ----
function normalizeHtml(html) {
  return html.replace(/\s+/g, " ").trim();
}

function main() {
  const records = loadRecords();
  const seen = new Map(); // normalized html -> component name
  const usedNames = new Set();
  const components = [];
  const manifest = [];

  records.forEach((rec, idx) => {
    const html = (rec.html || "").trim();
    if (!html.startsWith("<svg")) return;
    const norm = normalizeHtml(html);
    if (seen.has(norm)) {
      manifest.push({
        name: seen.get(norm),
        dup: true,
        section: rec.sectionClass,
        near: rec.nearText,
      });
      return;
    }

    const name = deriveName(rec, idx, usedNames);
    seen.set(norm, name);

    const nodes = parseNodes(html);
    const root = nodes.find((n) => n.type === "element" && n.tag === "svg") || nodes[0];

    const ids = new Set();
    collectIds(root, ids);
    const prefix = name.replace(/Icon$/, "").toLowerCase();

    const jsx = renderNode(root, ids, prefix, 2, true, true);

    const comp = `export function ${name}(props: React.SVGProps<SVGSVGElement>) {
  return (
${jsx}
  );
}`;
    components.push(comp);
    manifest.push({
      name,
      section: rec.sectionClass,
      near: (rec.nearText || "").slice(0, 60),
      widgetId: rec.widgetId,
    });
  });

  const header = `// Extracted SVG icons from fundyourfx.io
import * as React from "react";

`;
  fs.writeFileSync(OUT, header + components.join("\n\n") + "\n");

  // print manifest for orchestrator
  console.log("WROTE " + components.length + " components to " + OUT);
  for (const m of manifest) {
    if (m.dup) {
      console.log(`DUP   ${m.name}  <- ${m.section} / ${m.near || ""}`);
    } else {
      console.log(`${m.name}\t${m.section}\t${m.widgetId}\t${m.near || ""}`);
    }
  }
}

main();
