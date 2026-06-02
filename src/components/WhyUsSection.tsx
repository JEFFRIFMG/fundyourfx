import {
  FeatureTrustedSince2021ImageIcon,
  Feature24hDailyRewardsImageIcon,
  FeatureNoConsistencyRulesImageIcon,
  FeatureStaticDrawdownImageIcon,
  FeatureTotalRewardsImageIcon,
  FeatureBestConditionsImageIcon,
} from "@/components/icons";
import type { SVGProps } from "react";
import type { ComponentType } from "react";

interface WhyUsItem {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
}

const items: WhyUsItem[] = [
  {
    Icon: FeatureTrustedSince2021ImageIcon,
    title: "Trusted Since 2021",
    desc: "Built over 5 years and trusted by thousands of traders from 160+ countries.",
  },
  {
    Icon: Feature24hDailyRewardsImageIcon,
    title: "24h Daily Rewards",
    desc: "No long waiting periods, request your rewards and get paid fast.",
  },
  {
    Icon: FeatureNoConsistencyRulesImageIcon,
    title: "No Consistency Rules",
    desc: "Trade your own strategy without strict consistency requirements.",
  },
  {
    Icon: FeatureStaticDrawdownImageIcon,
    title: "Static Drawdown",
    desc: "No trailing drawdown moving against you while you trade.",
  },
  {
    Icon: FeatureTotalRewardsImageIcon,
    title: "$36m+ Total Rewards",
    desc: "Over $36 million already paid out. You could be next!",
  },
  {
    Icon: FeatureBestConditionsImageIcon,
    title: "Awarded For Best Trading Conditions",
    desc: "Recognized for creating a trading environment designed around traders.",
  },
];

export function WhyUsSection() {
  return (
    <section className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="text-center">
        <span className="inline-block text-base font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Why Us
        </span>
        <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text">
          What Makes Us Stand Out
        </h2>
        <p className="text-lg leading-[30px] text-[rgb(167,173,190)] mt-2">
          Why FundYourFX Is the Trader&rsquo;s Number One Choice
        </p>
      </div>

      <div className="relative overflow-hidden rounded-3xl border-[0.8px] border-[rgba(255,255,255,0.1)] mt-10">
        <img
          alt=""
          src="/images/fyfx-assets-box-why-us-left.png"
          className="absolute left-0 top-0 h-full w-1/2 object-cover opacity-60 pointer-events-none"
        />
        <img
          alt=""
          src="/images/fyfx-assets-box-why-us-right.png"
          className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-60 pointer-events-none"
        />

        <div className="grid md:grid-cols-3 relative z-10">
          {items.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="p-8 border-[0.5px] border-[rgba(255,255,255,0.06)]"
            >
              <Icon className="h-9 w-9" />
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-base leading-[26px] text-[rgb(178,178,178)]">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
