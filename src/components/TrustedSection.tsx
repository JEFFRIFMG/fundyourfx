type TrustedCard = {
  bgClass: string;
  title: string;
  desc: string;
  deco: {
    src: string;
    width: number;
    height: number;
    positionClass: string;
  };
  tag?: string;
};

const cards: readonly TrustedCard[] = [
  {
    bgClass: "bg-[url('/images/fyfx-assets-bg-box-scale-scaling-plan.png')] bg-cover bg-no-repeat bg-top",
    title: "Scale to $6M Funding",
    desc: "Grow your funding all the way to $6M with our industry-leading scaling plan.",
    deco: {
      src: "/images/fyfx-asset-pointer-up.svg",
      width: 24,
      height: 149,
      positionClass: "top-12 left-1/2 -translate-x-1/2",
    },
  },
  {
    bgClass: "bg-[url('/images/fyfx-asset-gauge-meters.svg')] bg-cover bg-no-repeat bg-[position:50%_0%]",
    title: "Built for Consistent Performance",
    desc: "Fair evaluations with no consistency rules, in a trading environment designed for your long-term success.",
    deco: {
      src: "/images/fyfx-asset-needles-gauge.svg",
      width: 96,
      height: 93,
      positionClass: "top-16 left-1/2 -translate-x-1/2",
    },
  },
  {
    bgClass: "bg-[url('/images/fyfx-asset-stick-bar-bg.png')] bg-cover bg-no-repeat bg-center",
    title: "Fast Payouts. Real Rewards.",
    desc: "Turn your trading results into real income. Get paid in as little as 24 hours.",
    deco: {
      src: "/images/fyfx-asset-stick-bar-1.svg",
      width: 262,
      height: 231,
      positionClass: "top-6 left-1/2 -translate-x-1/2",
    },
    tag: "Be The First",
  },
];

export function TrustedSection() {
  return (
    <section className="max-w-[1140px] mx-auto px-4 py-12">
      <div className="text-center">
        <span className="inline-block text-base font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Process
        </span>
        <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text mt-4">
          Built for Serious Traders
        </h2>
        <p className="text-lg leading-[30px] text-[rgb(167,173,190)] max-w-[755px] mx-auto mt-2">
          This makes FundYourFX one of the most trusted prop firm. Powerful funding, fast payouts, and real opportunities to grow.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-4 text-left">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`group relative h-[421px] px-6 pb-6 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(34,80,239,0.1)] overflow-hidden flex flex-col ${card.bgClass}`}
          >
            <img
              src="/images/fyfx-asset-light-effect-bg.png"
              alt=""
              className="absolute inset-x-0 top-0 h-[355px] w-full object-cover pointer-events-none opacity-100 group-hover:opacity-0 transition-opacity duration-300"
            />
            <img
              src="/images/fyfx-asset-light-effect-bg-hover.png"
              alt=""
              className="absolute inset-x-0 top-0 h-[355px] w-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {card.tag ? (
              <span className="absolute top-4 right-4 z-10 text-xs text-white/80 px-3 py-1 rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.2)]">
                {card.tag}
              </span>
            ) : null}

            <img
              src={card.deco.src}
              alt=""
              width={card.deco.width}
              height={card.deco.height}
              className={`absolute z-0 pointer-events-none ${card.deco.positionClass}`}
            />

            <div className="mt-auto relative z-10">
              <h3 className="text-xl leading-[30px] font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-base leading-[26px] font-normal text-[rgb(178,178,178)]">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
