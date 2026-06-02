const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-white"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const pills = ["Daily Rewards", "Start with $9", "Trusted since 2021"];

export function JourneySection() {
  return (
    <section className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="relative overflow-hidden rounded-3xl border-[0.8px] border-[rgba(255,255,255,0.1)] p-12 text-center">
        <img
          src="/images/fyfx-asset-cta-banner-Homepage.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10">
          <h2 className="text-[42px] font-bold leading-[58px] text-white">
            Start Your Journey!
          </h2>
          <p className="mt-2 text-lg leading-[30px] text-[rgb(167,173,190)]">
            Trade with the best conditions. Join 220,000+ traders from over 160
            countries.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {pills.map((pill) => (
              <span
                key={pill}
                className="flex items-center gap-2 rounded-full border-[0.8px] border-[rgba(34,80,239,0.3)] bg-[rgba(34,80,239,0.2)] px-4 py-2 text-sm font-medium text-white"
              >
                <CheckIcon />
                {pill}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#challengeSelection"
              className="rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-base font-medium text-white"
            >
              Start Challenge
            </a>
            <a
              href="https://discord.gg/EcwR4jTknZ"
              rel="nofollow noopener noreferrer"
              target="_blank"
              className="rounded-full border-[0.8px] border-[rgba(34,80,239,0.2)] bg-[rgba(34,80,239,0.2)] px-6 py-4 text-base font-medium text-white shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]"
            >
              Join Our Discord
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
