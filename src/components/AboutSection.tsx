const EYEBROW_CLASS =
  "inline-block text-base font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]";

const GLASS_BTN_CLASS =
  "inline-flex items-center gap-2 rounded-full px-6 py-4 text-base font-medium text-white bg-[rgba(34,80,239,0.2)] border-[0.8px] border-[rgba(34,80,239,0.2)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]";

const ARROW_ICON = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const PLAY_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

const AWARDS = [
  "/images/fyfx-asset-funded-trading-award-01.png",
  "/images/fyfx-asset-my-trading-review-award-01.png",
  "/images/fyfx-asset-my-trading-review-award-01.png",
];

export function AboutSection() {
  return (
    <section className="max-w-[1140px] mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative">
          <img
            src="/images/fyfx-asset-about-us-maps-bg.png"
            alt="FundYourFX global offices map"
            className="w-full"
          />
          <div className="absolute top-[20%] right-[10%] rounded-xl bg-[rgba(0,4,31,0.85)] border-[0.8px] border-[rgba(255,255,255,0.15)] px-4 py-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <div>
              <div className="text-sm font-semibold text-white">Victoria, Hong Kong</div>
              <div className="text-xs text-[rgb(167,173,190)]">Global Headquarter</div>
            </div>
          </div>
          <div className="absolute bottom-[18%] left-[8%] rounded-xl bg-[rgba(0,4,31,0.85)] border-[0.8px] border-[rgba(255,255,255,0.15)] px-4 py-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-red-500 to-white" />
            <div>
              <div className="text-sm font-semibold text-white">Jakarta, Indonesia</div>
              <div className="text-xs text-[rgb(167,173,190)]">Office</div>
            </div>
          </div>
        </div>

        <div>
          <span className={EYEBROW_CLASS}>About FundYourFX</span>
          <h2 className="text-left text-[42px] leading-[58px] font-bold fyfx-gradient-text mt-4">
            Who We Are and Our Mission
          </h2>
          <p className="mt-4 text-lg leading-[30px] text-[rgb(167,173,190)]">
            Since 2021, our goal has been to innovate prop trading. As one of the first firms to
            offer real Instant Funding, we’ve introduced several industry-shaping products. Our
            mission is simple: provide services that genuinely help traders scale. Backed by a 75+
            fintech team and trusted by thousands worldwide, FundYourFX is redefining what modern
            prop trading should be.
          </p>

          <div className="mt-6 relative rounded-2xl overflow-hidden border-[0.8px] border-[rgba(255,255,255,0.1)] h-[120px]">
            <img
              src="/images/fyfx-asset-company-preview.png"
              className="absolute inset-0 h-full w-full object-cover"
              alt=""
            />
            <div className="relative z-10 p-5 flex items-center justify-between">
              <div>
                <div className="text-base font-bold">FundYourFX</div>
                <div className="text-sm text-[rgb(167,173,190)]">Company Overview</div>
              </div>
              <a href="#" className={GLASS_BTN_CLASS}>
                {PLAY_ICON}
                Play Video
              </a>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <a href="/about/" className={GLASS_BTN_CLASS}>
              About Us {ARROW_ICON}
            </a>
            <a href="/contact/" className={GLASS_BTN_CLASS}>
              Contact Us {ARROW_ICON}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {AWARDS.map((src, index) => (
          <div
            key={index}
            className="relative h-[180px] flex items-center justify-center rounded-2xl overflow-hidden"
          >
            <img
              src="/images/fyfx-asset-certificate-frame-01.png"
              className="absolute inset-0 h-full w-full object-contain"
              alt=""
            />
            <img src={src} className="relative z-10 h-[120px] object-contain" alt="Award" />
          </div>
        ))}
      </div>
    </section>
  );
}
