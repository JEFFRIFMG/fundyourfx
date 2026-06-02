"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  prefix?: string;
  target: number;
  suffix?: string;
  label: string;
  orb: string;
  format?: boolean;
}

const STATS: Stat[] = [
  { prefix: "+", target: 36, suffix: "M", label: "In Payouts", orb: "/images/fyfx-assets-frame-coin-x1.webp" },
  { target: 150, suffix: "+", label: "Active Countries", orb: "/images/fyfx-assets-frame-globe-x1.webp" },
  { target: 24, suffix: "h", label: "Guaranteed Payout", orb: "/images/fyfx-assets-frame-time-x1.webp" },
  { target: 220000, label: "Active Traders", orb: "/images/fyfx-assets-frame-account-x1.webp", format: true },
];

const BRANDS = [
  "/images/fyfx-assets-brand-logo-new-ttp-x4.webp",
  "/images/fyfx-assets-brand-logo-new-tu-x4.webp",
  "/images/fyfx-assets-brand-logo-new-ft-x4.webp",
  "/images/fyfx-assets-brand-logo-new-tf-x4.webp",
];

const DURATION = 1500;
const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

function useCountUp(target: number, active: boolean): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let start: number | null = null;
    const step = (now: number): void => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / DURATION, 1);
      setValue(Math.round(easeOut(progress) * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);

  return value;
}

function StatItem({ stat, active }: { stat: Stat; active: boolean }): React.JSX.Element {
  const value = useCountUp(stat.target, active);
  const display = stat.format ? value.toLocaleString("en-US") : String(value);

  return (
    <div className="flex flex-col items-center text-center gap-3">
      <img src={stat.orb} alt="" className="h-20 w-20 object-contain" />
      <div className="text-[40px] leading-[48px] font-bold text-white">
        {stat.prefix}
        {display}
        {stat.suffix}
      </div>
      <div className="text-base text-[rgb(167,173,190)]">{stat.label}</div>
    </div>
  );
}

export function StatsSection(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative max-w-[1140px] mx-auto px-4 py-12">
      <img
        src="/images/fyfx-assets-FYFX-ray-light-revert.webp"
        alt=""
        className="absolute inset-x-0 top-0 w-full opacity-50 pointer-events-none"
      />

      <div className="relative z-10 text-center">
        <span className="inline-block text-base font-bold text-[rgb(178,178,178)] leading-4 bg-[rgba(34,80,239,0.1)] rounded-[52px] px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Fast. Global. Proven.
        </span>
        <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text mt-4">
          Our Numbers Speak for Themselves
        </h2>
      </div>

      <div className="relative z-10 mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} active={active} />
        ))}
      </div>

      <div className="relative z-10 mt-14">
        <h3 className="text-xl font-semibold text-white text-center">Featured by Leading Brands</h3>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-10">
          {BRANDS.map((src) => (
            <img key={src} src={src} alt="brand logo" className="h-8 w-auto opacity-80" />
          ))}
        </div>
      </div>
    </section>
  );
}
