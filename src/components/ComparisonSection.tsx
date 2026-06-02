const leftRows = [
  "Often run short-term, unstable business models.",
  "Offer standard, prop firm products with little innovation.",
  "Use B-Book execution, which often results in a conflict of interest.",
  "Hidden Rules and slow and conditional payouts.",
  "Provide limited scaling with unrealistic requirements.",
];

const rightRows = [
  "Has operated sustainably since 2021 with a proven track record.",
  "Offers innovative, next-generation prop firm products.",
  "Uses advanced risk management to Programme analytics designed to support simulated performance integrity and rule enforcement.",
  "Transparent Rules and fast and consistent payouts.",
  "Provides realistic, performance-based scaling.",
];

function CrossIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="rgba(255,255,255,0.4)"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg
      className="h-6 w-6 shrink-0 text-[rgb(122,151,247)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M13 7l-4 6h3l-1 4 4-6h-3l1-4z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ComparisonSection() {
  return (
    <section className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Comparison
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          Choosing FundYourFX Over Others
        </h2>
        <p className="mt-2 text-lg leading-[30px] text-[rgb(167,173,190)]">
          Discover how our unique funding model, payout speed, and trader-first
          conditions set a new standard.
        </p>
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-4 md:grid-cols-2">
        <div className="flex h-12 items-center justify-center text-[22px] font-semibold text-[rgb(178,178,178)]">
          Other Prop Firms
        </div>
        <div className="flex h-12 items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/fyfx-v5-logo.png"
            alt="FundYourFX"
            className="h-8 w-auto"
          />
        </div>

        <div className="flex flex-col gap-y-4">
          {leftRows.map((row) => (
            <div
              key={row}
              className="flex min-h-[88px] items-start gap-3 rounded-xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-5"
            >
              <CrossIcon />
              <span className="text-base leading-[26px] text-[rgb(178,178,178)]">
                {row}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-y-4">
          {rightRows.map((row) => (
            <div
              key={row}
              className="flex min-h-[88px] items-start gap-3 rounded-xl border-[0.8px] border-[rgba(33,81,242,0.5)] bg-[rgba(34,80,239,0.15)] p-5"
            >
              <BoltIcon />
              <span className="text-base leading-[26px] text-white">{row}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 text-center">
        <a
          href="#challengeSelection"
          className="inline-block rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-base font-medium text-white"
        >
          Get Started Now
        </a>
      </div>
    </section>
  );
}
