import {
  FaqNoConsistencyRulesIcon,
  FaqRewardSplitIcon,
  FaqUnlimitedTradingDaysIcon,
  FaqTrustedSince2021Icon,
  FaqUpTo6mFundingIcon,
  Faq24hRewardOnDemandIcon,
  FaqNewsEaAllowedIcon,
  FaqOneFreeResetIcon,
} from "@/components/icons";

interface WhyLoveItem {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const ROW_ONE: WhyLoveItem[] = [
  {
    Icon: FaqNoConsistencyRulesIcon,
    title: "No Consistency Rules",
    description: "Trade freely without strict consistency requirements.",
  },
  {
    Icon: FaqRewardSplitIcon,
    title: "Up To 100% Reward Split",
    description: "Keep up to 100% of your rewards.",
  },
  {
    Icon: FaqUnlimitedTradingDaysIcon,
    title: "Unlimited Trading Days",
    description: "Trade at your own pace without time pressure.",
  },
  {
    Icon: FaqTrustedSince2021Icon,
    title: "Trusted Since 2021",
    description: "Trade with a prop firm trusted by traders worldwide.",
  },
];

const ROW_TWO: WhyLoveItem[] = [
  {
    Icon: FaqUpTo6mFundingIcon,
    title: "Up To $6m Funding",
    description: "Scale up with access to larger simulated capital.",
  },
  {
    Icon: Faq24hRewardOnDemandIcon,
    title: "24h Reward On-demand",
    description: "Get your rewards processed quickly.",
  },
  {
    Icon: FaqNewsEaAllowedIcon,
    title: "News & EA Allowed",
    description: "Trade with more freedom and flexibility.",
  },
  {
    Icon: FaqOneFreeResetIcon,
    title: "One Free Reset If You Fail",
    description: "Get a free second chance after your first reward.",
  },
];

function WhyLoveCard({ Icon, title, description }: WhyLoveItem) {
  return (
    <div className="flex w-[330px] shrink-0 items-start gap-4 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(34,80,239,0.1)] p-5">
      <Icon className="h-9 w-9 shrink-0" />
      <div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="mt-1 text-base leading-[26px] text-[rgb(178,178,178)]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function WhyLoveSection() {
  return (
    <section className="overflow-hidden py-12">
      <div className="text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          The Prop Firm Traders Trust
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          Why Traders Love FYFX?
        </h2>
        <p className="mt-2 text-lg leading-[30px] text-[rgb(167,173,190)]">
          Everything other firms took away. We kept it. Then made it better
        </p>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 [animation:fyfx-marquee-scroll_40s_linear_infinite] hover:[animation-play-state:paused]">
          {Array.from({ length: 4 }).flatMap((_, repeat) =>
            ROW_ONE.map((item, index) => (
              <WhyLoveCard key={`row1-${repeat}-${index}`} {...item} />
            ))
          )}
        </div>
      </div>

      <div className="mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 [animation:fyfx-marquee-scroll_40s_linear_infinite_reverse] hover:[animation-play-state:paused]">
          {Array.from({ length: 4 }).flatMap((_, repeat) =>
            ROW_TWO.map((item, index) => (
              <WhyLoveCard key={`row2-${repeat}-${index}`} {...item} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
