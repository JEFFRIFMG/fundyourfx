"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ROTATING_WORDS = ["Scale", "Win", "Succeed"] as const;

interface PayoutItem {
  amount: string;
  name: string;
  flag: string;
  portrait: string;
}

const PAYOUT_ITEMS: PayoutItem[] = [
  {
    amount: "$250",
    name: "John Emerson Williams",
    flag: "/images/us.svg",
    portrait: "/images/John-Emerson-Williams-300x215.jpg",
  },
  {
    amount: "$128",
    name: "Ahmed Haytham",
    flag: "/images/eg.svg",
    portrait: "/images/Ahmed-Haytham-300x215.jpg",
  },
  {
    amount: "$1,063",
    name: "Alexander Eichmann",
    flag: "/images/at.svg",
    portrait: "/images/Alexander-Eichmann-300x215.jpg",
  },
  {
    amount: "$1,395",
    name: "Alexis Caner",
    flag: "/images/tr.svg",
    portrait: "/images/Alexis-Caner-300x215.jpg",
  },
  {
    amount: "$500",
    name: "Ali Haider Haider",
    flag: "/images/iq.svg",
    portrait: "/images/Ali-Haider-Haider-300x215.jpg",
  },
  {
    amount: "$2,750",
    name: "Anouar Bennani",
    flag: "/images/fr.svg",
    portrait: "/images/Anouar-Bennani-300x215.jpg",
  },
  {
    amount: "$5,235",
    name: "Łukasz Nowak",
    flag: "/images/pl.svg",
    portrait: "/images/Lukasz-Nowak-300x215.jpg",
  },
  {
    amount: "$500",
    name: "Hamza Bdirina",
    flag: "/images/dz.svg",
    portrait: "/images/Hamza-Bdirina-300x215.jpg",
  },
  {
    amount: "$4,756",
    name: "Kamaldeep Verma",
    flag: "/images/in.svg",
    portrait: "/images/Kamaldeep-Verma-300x215.jpg",
  },
  {
    amount: "$4,756",
    name: "Muhammad Umair",
    flag: "/images/pk.svg",
    portrait: "/images/Muhammad-Umair-300x215.jpg",
  },
];

const FEATURE_PILLS = [
  "Payouts in 24 hours",
  "100% Refund",
  "No Consistency Rule",
  "Trusted since 2021",
  "$36M+ Rewards Paid",
] as const;

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-white"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PayoutTicker() {
  const items = [...PAYOUT_ITEMS, ...PAYOUT_ITEMS];

  return (
    <div className="mx-auto mt-[50px] h-[81.6px] max-w-[1140px] overflow-hidden">
      <div className="flex w-max gap-[9px] [animation:fyfx-marquee-card-scroll_50s_linear_infinite_reverse] hover:[animation-play-state:paused]">
        {items.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex h-[81.6px] w-[295px] items-center gap-3 rounded-[10px] border-[0.8px] border-[rgba(34,80,239,0.3)] bg-[rgba(34,80,239,0.2)] p-2"
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-[18px] font-bold leading-[26px] text-white">
                {item.amount}
              </span>
              <span className="flex items-center gap-2">
                <span className="truncate text-[16px] font-medium text-white">
                  {item.name}
                </span>
                <Image
                  src={item.flag}
                  alt=""
                  width={15}
                  height={11}
                  className="h-[11px] w-[15px] shrink-0"
                />
              </span>
            </div>
            <Image
              src={item.portrait}
              alt={item.name}
              width={72}
              height={62}
              className="h-[62px] w-[72px] shrink-0 rounded-[8px] object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturePills() {
  const pills = [
    ...FEATURE_PILLS,
    ...FEATURE_PILLS,
    ...FEATURE_PILLS,
    ...FEATURE_PILLS,
  ];

  return (
    <div className="mx-auto mt-6 h-[45.6px] max-w-[1140px] overflow-hidden">
      <div className="flex w-max items-center gap-4 [animation:fyfx-marquee-scroll_30s_linear_infinite]">
        {pills.map((label, index) => (
          <div
            key={`${label}-${index}`}
            className="flex items-center gap-[10px] rounded-[50px] border-[0.8px] border-[rgba(34,80,239,0.2)] bg-[rgba(34,80,239,0.2)] py-2 pr-4 pl-2"
          >
            <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[rgb(45,77,224)]">
              <CheckIcon />
            </span>
            <span className="text-[16px] font-medium whitespace-nowrap text-white">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [animateIn, setAnimateIn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimateIn(false);
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimateIn(true));
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="fyfx-section-glow relative bg-[url('/images/fyfx-2026-bg-hero-02-1.svg')] bg-[length:auto] bg-[position:50%_0%] bg-no-repeat pt-[129px] pb-[40px] text-center">
      <div className="pointer-events-none absolute top-[50px] left-0 z-0 flex w-full justify-between overflow-hidden">
        <Image
          src="/images/fyfx-2026-bg-hero-04-convert-webp.webp"
          alt=""
          width={704}
          height={602}
          aria-hidden="true"
          className="w-1/2 max-w-[704px]"
        />
        <Image
          src="/images/fyfx-2026-bg-hero-03-convert-webp.webp"
          alt=""
          width={704}
          height={639}
          aria-hidden="true"
          className="w-1/2 max-w-[704px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1140px] px-4 pt-[100px]">
        <div className="flex items-center justify-center gap-[5px]">
          <Image
            src="/images/fyfx-assets-frame-2147206109-x4.webp"
            alt="Customer avatars"
            width={60}
            height={24}
            className="h-[24px] w-[60px]"
          />
          <p className="text-[16px] leading-[16px] font-normal text-[rgb(167,173,190)]">
            <span className="text-white">4.7/5</span> From 3,602 Customers
          </p>
        </div>

        <h1 className="mx-0 mt-2 mb-4 text-4xl leading-tight font-bold text-white md:text-[58px] md:leading-[74px]">
          For Traders Who <br /> Want to{" "}
          <span className="relative inline-block overflow-hidden align-bottom">
            <span
              className={`inline-block bg-[linear-gradient(rgb(76,117,225)_0%,rgb(33,81,242)_100%)] bg-clip-text text-transparent transition-all duration-500 ease-out ${
                animateIn
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-1/2 opacity-0"
              }`}
            >
              {ROTATING_WORDS[wordIndex]}
            </span>
          </span>
        </h1>

        <p className="mx-auto max-w-[600px] text-[18px] leading-[30px] font-normal text-[rgb(167,173,190)]">
          Unlock Up to $6M in simulated funding, daily rewards, and
          industry-leading programs to power your breakthrough
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="#challengeSelection"
            className="rounded-full bg-[linear-gradient(rgb(76,117,225),rgb(33,81,242))] px-6 py-4 text-[16px] leading-[16px] font-medium text-white"
          >
            Start Challenge
          </a>
          <a
            href="https://discord.gg/EcwR4jTknZ"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="rounded-full border-[0.8px] border-[rgba(34,80,239,0.2)] bg-[rgba(34,80,239,0.2)] px-6 py-4 text-[16px] leading-[16px] font-medium text-white shadow-[rgba(0,0,0,0.25)_0px_4px_16px_0px,rgba(34,80,239,0.15)_0px_2px_8px_0px,rgba(255,255,255,0.25)_0px_1px_0px_0px_inset,rgba(255,255,255,0.1)_0px_-1px_0px_0px_inset]"
          >
            Join Our Discord
          </a>
        </div>

        <PayoutTicker />
        <FeaturePills />
      </div>
    </section>
  );
}
