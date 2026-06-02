import type { ComponentType, SVGProps } from "react";

import {
  Step1ChoosePlanIcon,
  Step2TradeEarnIcon,
  Step3GetPaidIcon,
} from "@/components/icons";

interface Step {
  step: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const STEPS: readonly Step[] = [
  {
    step: "Step 1",
    Icon: Step1ChoosePlanIcon,
    title: "Choose Your Funding Plan",
    description:
      "Select the account type that fits your trading style and start instantly.",
  },
  {
    step: "Step 2",
    Icon: Step2TradeEarnIcon,
    title: "Trade & Earn Rewards",
    description:
      "Follow clear rules with no hidden restrictions and achieve the targets.",
  },
  {
    step: "Step 3",
    Icon: Step3GetPaidIcon,
    title: "Get Paid Fast, Anytime",
    description:
      "Request reward withdrawals and receive payouts within 24h via crypto or bank.",
  },
];

const pillShadow =
  "shadow-[rgba(0,0,0,0.25)_0px_4px_16px_0px,rgba(34,80,239,0.15)_0px_2px_8px_0px,rgba(255,255,255,0.25)_0px_1px_0px_0px_inset,rgba(255,255,255,0.1)_0px_-1px_0px_0px_inset]";

export function StepsSection() {
  return (
    <section className="mx-auto w-full max-w-[1140px] px-4 py-12">
      <div className="text-center">
        <span
          className={`inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-[16px] font-bold leading-[16px] text-[rgb(178,178,178)] backdrop-blur-[2px] ${pillShadow}`}
        >
          Process
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          How to Get Started
        </h2>
        <p className="mt-2 text-[18px] font-normal leading-[30px] text-[rgb(167,173,190)]">
          Start earning with FundYourFX in just three simple steps:
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-[18px] md:flex-row">
        {STEPS.map(({ step, Icon, title, description }) => (
          <div
            key={step}
            className="relative flex min-h-[207px] flex-1 flex-col gap-5 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[url(/images/fyfx-assets-bg-box-completed.png)] bg-cover bg-no-repeat px-6 py-4"
          >
            <div className="flex items-center justify-between">
              <Icon className="h-10 w-10" />
              <span
                className={`rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-[16px] font-bold text-white ${pillShadow}`}
              >
                {step}
              </span>
            </div>
            <h3 className="text-[18px] font-bold leading-[28px] text-white">
              {title}
            </h3>
            <p className="text-[16px] font-normal leading-[26px] text-[rgb(178,178,178)]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
