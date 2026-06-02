"use client";

import { useEffect, useMemo, useState } from "react";
import { PRICING_VARIANTS } from "@/data/pricing";
import type { PricingSizeCard, PricingVariant } from "@/data/pricing";
import {
  ChallengeBadgeCircleIcon,
  ChallengeBadgeRingIcon,
  ChallengeLightningIcon,
  ChallengeQuestIcon,
  AngleDownIcon,
  CheckCircleFilledIcon,
} from "@/components/icons";

type IconComponent = (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;

interface VariantTab {
  key: string;
  label: string;
  badge?: string;
}

interface ProgramTab {
  key: string;
  label: string;
  icon: IconComponent;
  variants: VariantTab[];
}

const PROGRAMS: ProgramTab[] = [
  {
    key: "step-1",
    label: "1-Step",
    icon: ChallengeBadgeCircleIcon,
    variants: [
      { key: "step-1-classic", label: "1-Step Classic", badge: "Most popular" },
      { key: "step-1-pap", label: "1-Step Pay After Pass" },
    ],
  },
  {
    key: "step-2",
    label: "2-Step",
    icon: ChallengeBadgeRingIcon,
    variants: [
      { key: "step-2-classic", label: "2-Step Classic", badge: "Most popular" },
      { key: "step-2-pro", label: "2-Step Pro", badge: "New" },
    ],
  },
  {
    key: "instant-funding",
    label: "Instant Funding",
    icon: ChallengeLightningIcon,
    variants: [
      { key: "instant-funding-classic", label: "Instant Funding Classic" },
      { key: "instant-funding-pro", label: "Instant Funding Pro", badge: "New" },
    ],
  },
  {
    key: "10x-quest",
    label: "10X Quest",
    icon: ChallengeQuestIcon,
    variants: [{ key: "10x-quest", label: "10X Quest" }],
  },
];

const ACTIVE_GRADIENT =
  "bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)]";
const INACTIVE_BORDER =
  "bg-[rgba(34,80,239,0.2)] border-[0.8px] border-[rgb(33,81,242)]";
const PILL_SHADOW =
  "shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]";

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

interface CountdownProps {
  target: number;
}

function Countdown({ target }: CountdownProps) {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, target - now);
  const totalMinutes = Math.floor(remaining / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;

  return (
    <span className="flex items-center gap-1 text-base font-medium bg-[rgba(34,80,239,0.2)] border-[0.8px] border-[rgba(34,80,239,0.3)] rounded-full px-3 py-1 w-fit text-white">
      🔥 Offer ends in {pad(days)} D {pad(hours)} H {pad(minutes)} M
    </span>
  );
}

export function ProgramsSection() {
  const [activeProgram, setActiveProgram] = useState<string>("step-1");
  const [activeVariantKey, setActiveVariantKey] = useState<string>(
    PROGRAMS[0].variants[0].key,
  );
  const [activeSizeIndex, setActiveSizeIndex] = useState<number>(0);
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);

  // Computed once: 2 days, 12 hours, 26 minutes from initial render.
  const [countdownTarget] = useState<number>(
    () => Date.now() + (2 * 24 * 60 + 12 * 60 + 26) * 60000,
  );

  const program: ProgramTab =
    PROGRAMS.find((p) => p.key === activeProgram) ?? PROGRAMS[0];

  const variant: PricingVariant | undefined = useMemo(
    () => PRICING_VARIANTS.find((v) => v.key === activeVariantKey),
    [activeVariantKey],
  );

  const sizes: PricingSizeCard[] = variant?.sizes ?? [];
  const safeSizeIndex = Math.min(activeSizeIndex, Math.max(0, sizes.length - 1));
  const card: PricingSizeCard | undefined = sizes[safeSizeIndex];

  const phases = card?.phases ?? [];
  const safePhaseIndex = Math.min(
    activePhaseIndex,
    Math.max(0, phases.length - 1),
  );
  const activePhase = phases[safePhaseIndex];

  const allInclude = card?.allInclude ?? [];
  const half = Math.ceil(allInclude.length / 2);
  const column1 = allInclude.slice(0, half);
  const column2 = allInclude.slice(half);

  function handleProgramChange(p: ProgramTab) {
    setActiveProgram(p.key);
    setActiveVariantKey(p.variants[0].key);
    setActiveSizeIndex(0);
    setActivePhaseIndex(0);
  }

  function handleVariantChange(key: string) {
    setActiveVariantKey(key);
    setActiveSizeIndex(0);
    setActivePhaseIndex(0);
  }

  function handleSizeChange(index: number) {
    setActiveSizeIndex(index);
    setActivePhaseIndex(0);
  }

  const showVariantRow = program.variants.length > 1;
  const ProgramIcon = program.icon;

  return (
    <section
      id="challengeSelection"
      className="relative bg-[rgb(0,2,15)] text-white"
    >
      <div id="pricing" />
      <div className="max-w-[1140px] mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <span
            className={`inline-block text-[16px] font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 backdrop-blur-[2px] ${PILL_SHADOW}`}
          >
            Programs
          </span>
          <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text">
            Select Your Route to Success
          </h2>
          <p className="text-lg leading-[30px] font-normal text-[rgb(167,173,190)]">
            Each trader is different, which is why we provide a range of tailored
            account options.
          </p>
        </div>

        {/* Program tabs */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PROGRAMS.map((p) => {
            const Icon = p.icon;
            const active = p.key === activeProgram;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => handleProgramChange(p)}
                className={`flex items-center gap-[10px] px-6 py-3 h-14 rounded-lg text-base font-bold text-white leading-4 ${
                  active ? ACTIVE_GRADIENT : INACTIVE_BORDER
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="flex-1 text-left">{p.label}</span>
                <AngleDownIcon className="h-3 w-3 ml-auto" />
              </button>
            );
          })}
        </div>

        {/* Variant tabs */}
        {showVariantRow ? (
          <div className="mt-4 flex flex-col lg:flex-row gap-4">
            {program.variants.map((v) => {
              const active = v.key === activeVariantKey;
              return (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => handleVariantChange(v.key)}
                  className={`flex-1 flex items-center justify-center gap-[10px] px-6 py-4 h-16 rounded-[99px] text-base font-bold text-white ${
                    active ? ACTIVE_GRADIENT : INACTIVE_BORDER
                  }`}
                >
                  {v.label}
                  {v.badge ? (
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-[52px] ml-[10px] ${PILL_SHADOW}`}
                    >
                      {v.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Size selector */}
        <div className="py-5 flex flex-wrap gap-4">
          {sizes.map((s, i) => {
            const active = i === safeSizeIndex;
            return (
              <button
                key={s.size}
                type="button"
                onClick={() => handleSizeChange(i)}
                className="flex-1 min-w-[100px] flex flex-col items-center gap-3 rounded-2xl py-2"
              >
                <span
                  className={`h-[33px] w-[33px] rounded-full border flex items-center justify-center ${
                    active
                      ? "border-[rgb(10,132,255)]"
                      : "border-[rgba(255,255,255,0.3)]"
                  }`}
                >
                  {active ? (
                    <span className="h-5 w-5 rounded-full bg-[linear-gradient(180deg,rgb(0,114,255)_0%,rgb(0,92,255)_100%)]" />
                  ) : null}
                </span>
                <span
                  className={`text-base font-semibold ${
                    active ? "text-[rgb(10,132,255)]" : "text-white"
                  }`}
                >
                  {s.size}
                </span>
              </button>
            );
          })}
        </div>

        {/* Card area */}
        {card ? (
          <div
            key={`${activeVariantKey}-${card.size}`}
            className="grid lg:grid-cols-[292px_1fr_386px] gap-6 items-start"
          >
            {/* LEFT */}
            <div className="p-6 bg-[rgba(34,80,239,0.1)] rounded-2xl border-[0.8px] border-[rgba(10,132,255,0.39)] flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <ProgramIcon className="h-6 w-6" />
                <span className="text-base font-bold">{card.label}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl leading-[46px] font-bold text-[rgb(33,81,242)]">
                  {card.price}
                </span>
                {card.oldPrice ? (
                  <span className="text-2xl leading-[34px] font-bold text-white line-through">
                    {card.oldPrice}
                  </span>
                ) : null}
              </div>
              {card.oldPrice ? <Countdown target={countdownTarget} /> : null}
              <div className="border-t border-[rgba(255,255,255,0.1)]" />
              <a
                href={card.ctaHref}
                rel="nofollow noopener noreferrer"
                target="_blank"
                className="w-full text-center text-base font-semibold px-6 py-4 rounded-[32px] bg-[linear-gradient(180deg,rgb(76,117,255)_0%,rgb(26,79,255)_100%)] text-white"
              >
                {card.ctaText}
              </a>
            </div>

            {/* MIDDLE */}
            <div className="flex flex-col gap-5">
              <span className="text-base font-bold">{card.includesHeading}</span>
              <div className="flex gap-2 flex-wrap">
                {phases.map((phase, i) => {
                  const active = i === safePhaseIndex;
                  return (
                    <button
                      key={phase.label}
                      type="button"
                      onClick={() => setActivePhaseIndex(i)}
                      className={`px-4 py-[9px] text-base font-semibold rounded-full ${
                        active
                          ? `text-white ${ACTIVE_GRADIENT}`
                          : "text-[rgba(242,242,242,0.6)] bg-[rgba(34,80,239,0.2)] border-[0.8px] border-[rgb(33,81,242)]"
                      }`}
                    >
                      {phase.label}
                    </button>
                  );
                })}
              </div>
              <div>
                {activePhase?.rows.map((row) => (
                  <div
                    key={row.label}
                    className="mb-[15px] flex items-start justify-between text-base font-medium"
                  >
                    <span className="flex items-start gap-2">
                      <CheckCircleFilledIcon className="h-5 w-5 text-[#0A84FF]" />
                      {row.label}
                    </span>
                    <span>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="p-6 bg-[rgba(34,80,239,0.1)] rounded-2xl border-[0.8px] border-[rgb(33,81,242)] flex flex-col gap-5">
              <span className="text-base font-bold">All Accounts Include:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div className="flex flex-col gap-4">
                  {column1.map((row) => (
                    <div key={row.label}>
                      <span className="text-base text-white">{row.label}</span>
                      <div className="flex items-center gap-2">
                        <CheckCircleFilledIcon className="h-5 w-5 text-[#0A84FF]" />
                        <span className="text-base font-medium">{row.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-4">
                  {column2.map((row) => (
                    <div key={row.label}>
                      <span className="text-base text-white">{row.label}</span>
                      <div className="flex items-center gap-2">
                        <CheckCircleFilledIcon className="h-5 w-5 text-[#0A84FF]" />
                        <span className="text-base font-medium">{row.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
