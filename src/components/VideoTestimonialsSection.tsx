type Testimonial = {
  img: string;
  quote: string;
  name: string;
  amount: string;
  payouts: string;
  duration: string;
};

const testimonials: Testimonial[] = [
  {
    img: "Hammad-2.webp",
    quote: "“No limit on trade or daily drawdown, it makes my trading life relaxed.”",
    name: "Hammad",
    amount: "$950",
    payouts: "2 Payouts",
    duration: "0:42",
  },
  {
    img: "Thomas.webp",
    quote: "“FundYourFX not hiding any rules, and it is really important for me.”",
    name: "Thomas",
    amount: "$3,670",
    payouts: "2 Payouts",
    duration: "0:42",
  },
  {
    img: "Tony.webp",
    quote: "“Payouts is very important for me. FundYourFX has very fast payouts!”",
    name: "Tony",
    amount: "$16,490",
    payouts: "15 Payouts",
    duration: "0:42",
  },
  {
    img: "Jesse.webp",
    quote: "“The rules on FundYourFX are great rules because it helps me become a better trader.”",
    name: "Jesse",
    amount: "$52,950",
    payouts: "11 Payouts",
    duration: "0:42",
  },
  {
    img: "fyfx-assets-v5-video-testimonials-ahmed.webp",
    quote: "“The first thing that made me moving to FundYourFX was that The Rules. The Rules are very Trader Friendly!”",
    name: "Ahmed",
    amount: "$1,189",
    payouts: "4 Payouts",
    duration: "0:42",
  },
  {
    img: "Hammad.webp",
    quote: "“Consistent make my trading life easy and I can see a positive future!”",
    name: "Hammad",
    amount: "$950",
    payouts: "2 Payouts",
    duration: "0:42",
  },
  {
    img: "Andrew.webp",
    quote: "“I started very slow, but the trading is smoother than I imagine!”",
    name: "Andrew",
    amount: "$37,873",
    payouts: "8 Payouts",
    duration: "0:42",
  },
  {
    img: "Brant.webp",
    quote: "“Cool thing about FundYourFX is they have no max daily drawdown!”",
    name: "Brant",
    amount: "$2,549",
    payouts: "3 Payouts",
    duration: "0:42",
  },
  {
    img: "Flavius.webp",
    quote: "“So many prop firm are very expensive compare to FundYourFX.”",
    name: "Flavius",
    amount: "$723",
    payouts: "3 Payouts",
    duration: "0:42",
  },
];

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="group relative h-[442px] w-[273px] shrink-0 overflow-hidden rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${item.img}`}
        alt={item.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgba(0,4,31,0.9)_0%,rgba(0,4,31,0)_100%)]" />

      <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between">
        <div className="flex items-center gap-1 rounded-full bg-[rgba(0,0,0,0.4)] px-2 py-1 text-xs text-white">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          Verified User
        </div>
        <span className="text-xs text-white/90">{item.duration}</span>
      </div>

      <p className="invisible absolute inset-x-4 top-12 z-10 translate-y-2 text-base font-medium leading-[26px] text-white opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {item.quote}
      </p>

      <div className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(33,81,242,0.9)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="white"
          aria-hidden="true"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>

      <div className="absolute inset-x-4 bottom-4 z-10">
        <p className="text-base font-semibold text-white">{item.name}</p>
        <div className="mt-1 flex items-center">
          <span className="text-2xl font-bold text-[rgb(122,151,247)]">
            {item.amount}
          </span>
          <span className="ml-2 rounded-full bg-[rgba(34,80,239,0.6)] px-2 py-1 text-xs font-semibold text-white">
            {item.payouts}
          </span>
        </div>
      </div>
    </div>
  );
}

export function VideoTestimonialsSection() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section>
      <div className="mx-auto max-w-[1140px] px-4 pt-12 text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Testimonials
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          Video Testimonials
        </h2>
        <p className="mt-2 text-lg leading-[30px] text-[rgb(167,173,190)]">
          Watch genuine video testimonials from real traders who are succeeding
          and growing with us.
        </p>
      </div>

      <div className="mt-10 overflow-hidden pb-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 [animation:fyfx-marquee-card-scroll_60s_linear_infinite] hover:[animation-play-state:paused]">
          {loop.map((item, i) => (
            <TestimonialCard key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
