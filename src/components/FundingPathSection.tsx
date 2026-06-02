"use client";

import { useState } from "react";

import { FundingPathCheckCircleIcon } from "@/components/icons";

interface FundingTab {
  label: string;
  title: string;
  description: string;
  features: string[];
}

const TABS: FundingTab[] = [
  {
    label: "1-Step",
    title: "1-Step Challenge",
    description:
      "A streamlined evaluation for traders who prefer a quick, straightforward path to funding without unnecessary obstacles.",
    features: [
      "Only one phase to complete",
      "No consistency rule",
      "Fair and reachable profit target",
      "Daily Reward Requests",
      "Start with just $9",
    ],
  },
  {
    label: "2-Step",
    title: "2-Step Challenge",
    description:
      "A structured evaluation for traders who appreciate a classic challenge format with flexible rules and scalable payouts.",
    features: [
      "Two-phase evaluation with clear objectives",
      "No consistency rule",
      "Generous drawdown",
      "Unlimited trading days",
      "Our trader’s favorite",
    ],
  },
  {
    label: "Instant Funding",
    title: "Instant Funding",
    description:
      "For traders who want to skip the evaluation and start trading funded capital immediately.",
    features: [
      "Skip evaluations, no waiting",
      "No consistency rule",
      "Same-day payouts available",
      "Up to 95% payout share",
      "Start with just $47",
    ],
  },
  {
    label: "10X Quest",
    title: "10X Quest",
    description:
      "Our signature growth program, designed for ambitious traders ready to amplify their capital in record time.",
    features: [
      "10x your investment in 10 days",
      "Hit an easy target, get paid a fixed reward",
      "Fast-paced, gamified challenge experience",
      "Entry costs kept intentionally low",
      "Revolutionary & unique 1-of-1 program",
    ],
  },
];

export function FundingPathSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = TABS[activeIndex];

  return (
    <section className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Why Us
        </span>
        <h2 className="mt-4 text-[42px] font-bold leading-[58px] text-white">
          A Funding Path for{" "}
          <span className="text-[rgb(122,151,247)]">Every Trader</span>
        </h2>
        <p className="mx-auto mt-2 max-w-[720px] text-lg leading-[30px] text-[rgb(167,173,190)]">
          From instant simulated access to structured evaluation pathways and
          high-growth challenges, choose the program that fits the way you trade.
        </p>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex flex-wrap gap-2 rounded-full border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(34,80,239,0.1)] p-1">
          {TABS.map((tab, index) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={
                index === activeIndex
                  ? "rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-3 text-base font-semibold text-white"
                  : "rounded-full bg-transparent px-6 py-3 text-base font-semibold text-white/80"
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div
        key={activeTab.label}
        className="mt-8 grid gap-8 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(34,80,239,0.1)] p-8 lg:grid-cols-2"
      >
        <div>
          <h3 className="text-[22px] font-bold text-white">{activeTab.title}</h3>
          <p className="mt-3 text-base leading-[26px] text-[rgb(167,173,190)]">
            {activeTab.description}
          </p>
          <a
            href="#challengeSelection"
            className="mt-6 inline-block rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-base font-medium text-white"
          >
            Get Funded
          </a>
        </div>
        <ul className="space-y-4">
          {activeTab.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <FundingPathCheckCircleIcon className="h-5 w-5 shrink-0" />
              <span className="text-base text-white">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
