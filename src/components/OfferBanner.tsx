"use client";

import { useState } from "react";

export function OfferBanner() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    void navigator.clipboard.writeText("NEW55");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="mx-auto max-w-[1140px] px-4 py-6">
      <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] p-8 lg:flex-row lg:items-center">
        <img
          src="/images/fyfx-assets-bg-light-ray-mix-x1.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10">
          <span className="text-sm font-bold text-[rgb(178,178,178)]">
            Exclusive Offer
          </span>
          <h2 className="text-[28px] font-bold leading-9 text-white">
            New to FundYourFX?{" "}
            <span className="text-[rgb(122,151,247)]">55% OFF</span>
          </h2>
          <p className="mt-1 text-base text-[rgb(167,173,190)]">
            Start your first account with our highest discount ever.
          </p>
        </div>
        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <span className="rounded-lg border border-dashed border-[rgba(255,255,255,0.3)] px-4 py-2 font-bold tracking-widest text-white">
            NEW55
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-full border-[0.8px] border-[rgba(34,80,239,0.2)] bg-[rgba(34,80,239,0.2)] px-5 py-3 text-base font-medium text-white shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]"
          >
            {copied ? "Copied!" : "Copy Code"}
          </button>
          <a
            href="#challengeSelection"
            className="rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-5 py-3 text-base font-medium text-white"
          >
            Get Funded
          </a>
        </div>
      </div>
    </section>
  );
}
