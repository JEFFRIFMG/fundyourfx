// Downloads all assets from fundyourfx.io to public/
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const IMAGES = [
  // Banners & logo
  "https://fundyourfx.io/wp-content/uploads/2026/02/002-mobile-banner-5-2026-2-scaled.png",
  "https://fundyourfx.io/wp-content/uploads/2026/02/002-web-banner-5-2026-2.png",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-v5-logo.png",
  // Menu icons
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-icon-menu-1-step-evaluation.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-icon-menu-2-step-evaluation.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-icon-menu-instant-funding.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-icon-menu-10x-quest.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-icon-menu-dashboard-2.svg",
  // Hero
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-2026-bg-hero-02-1.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-2026-bg-hero-04-convert-webp.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-2026-bg-hero-03-convert-webp.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-frame-2147206109-x4.webp",
  // Flags (payout ticker)
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/us.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/eg.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/at.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/tr.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/iq.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/fr.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/pl.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/dz.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/in.svg",
  "https://fundyourfx.io/wp-content/plugins/svg-flags-lite/assets/flag-icon-css/flags/4x3/pk.svg",
  // Payout ticker portraits
  "https://fundyourfx.io/wp-content/uploads/2026/03/John-Emerson-Williams-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Ahmed-Haytham-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Alexander-Eichmann-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Alexis-Caner-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Ali-Haider-Haider-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Anouar-Bennani-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Lukasz-Nowak-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Hamza-Bdirina-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Kamaldeep-Verma-300x215.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Muhammad-Umair-300x215.jpg",
  // Decorative / cards
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-light-effect-bg.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-light-effect-bg-hover.png",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-pointer-up.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-needles-gauge.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-stick-bar-1.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-gauge-meters.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-stick-bar-bg.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-assets-bg-box-completed.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-assets-bg-box-scale.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-assets-bg-box-scale-scaling-plan.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-assets-box-why-us-left.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-assets-box-why-us-right.png",
  "https://fundyourfx.io/wp-content/uploads/2026/05/fyfx-assets-icon-center-propfirm-trust-frame.webp",
  // Platform icons
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-matchtrade-icon.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-mt5-icon.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-trading-view-icon.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-ai-coach-icon.png",
  // Awards & brand logos
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-funded-trading-award-01.png",
  "https://fundyourfx.io/wp-content/uploads/2026/01/fyfx-asset-my-trading-review-award-01.png",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-brand-logo-new-ttp-x4.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-brand-logo-new-tu-x4.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-brand-logo-new-ft-x4.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/04/fyfx-assets-brand-logo-new-tf-x4.webp",
  // Video testimonial covers
  "https://fundyourfx.io/wp-content/uploads/2026/05/Hammad-2.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Thomas.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Tony.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Jesse.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/fyfx-assets-v5-video-testimonials-ahmed.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Hammad.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Andrew.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Brant.webp",
  "https://fundyourfx.io/wp-content/uploads/2026/05/Flavius.webp",
  // Trader interview covers
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-17.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-18.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-19.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-09.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-01-1.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-02.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-03.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-04.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-05.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-06.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-07.jpg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-asset-trader-interviews-cover-16.jpg",
];

const SEO = [
  "https://fundyourfx.io/wp-content/uploads/2026/02/fyfx-v5-favicon-gradient-v2.svg",
  "https://fundyourfx.io/wp-content/uploads/2026/02/cropped-fyfx-v5-favicon-gradient-v2.png",
  "https://fundyourfx.io/wp-content/uploads/2023/01/logo-for-icon-fundyourfx-071-300x300-1.png",
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36";

async function download(url, destDir) {
  const name = decodeURIComponent(new URL(url).pathname.split("/").pop());
  const dest = path.join(destDir, name);
  if (existsSync(dest)) return { name, status: "exists" };
  const res = await fetch(url, { headers: { "User-Agent": UA, Referer: "https://fundyourfx.io/" } });
  if (!res.ok) return { name, status: `HTTP ${res.status}` };
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return { name, status: `ok (${(buf.length / 1024).toFixed(1)} KB)` };
}

async function batch(urls, destDir, size = 4) {
  await mkdir(destDir, { recursive: true });
  const results = [];
  for (let i = 0; i < urls.length; i += size) {
    const chunk = urls.slice(i, i + size);
    const settled = await Promise.allSettled(chunk.map((u) => download(u, destDir)));
    settled.forEach((s, j) => {
      if (s.status === "fulfilled") results.push(s.value);
      else results.push({ name: chunk[j], status: "FAILED: " + s.reason?.message });
    });
  }
  return results;
}

const imgResults = await batch(IMAGES, "public/images");
const seoResults = await batch(SEO, "public/seo");
const all = [...imgResults, ...seoResults];
const failed = all.filter((r) => r.status.startsWith("FAILED") || r.status.startsWith("HTTP"));
console.log(`Downloaded ${all.length - failed.length}/${all.length}`);
if (failed.length) {
  console.log("FAILURES:");
  failed.forEach((f) => console.log(" -", f.name, f.status));
}
