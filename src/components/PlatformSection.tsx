"use client";

import { useState } from "react";

interface Credential {
  label: string;
  value: string;
}

const credentials: Credential[] = [
  { label: "Login ID", value: "mt@fundyourfx.com" },
  { label: "Password", value: "&&FWcKeFfT15" },
  { label: "Server", value: "MatchTrade FundYourFX" },
];

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    void navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy"}
      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(34,80,239,0.2)]"
    >
      {copied ? (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

export function PlatformSection() {
  return (
    <section className="mx-auto max-w-[1140px] px-4 py-12">
      <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl border-[0.8px] border-[rgba(255,255,255,0.1)] p-10 lg:grid-cols-2">
        <img
          src="/images/fyfx-assets-demo-account-bg-2147205666.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10">
          <h2 className="text-[36px] font-bold leading-[46px] text-white">
            Trading Platform Partnered with{" "}
            <span className="text-[rgb(122,151,247)]">TradingView</span>
          </h2>
          <p className="mt-3 text-base leading-[26px] text-[rgb(167,173,190)]">
            Our partnership with Match Trade and TradingView positions us as a
            trustworthy and trader-friendly prop firm in the industry.
          </p>
          <h3 className="mt-8 text-xl font-semibold text-white">
            Ready to see the best spreads in action?
          </h3>
          <p className="mt-2 text-base leading-[26px] text-[rgb(167,173,190)]">
            Use the login details on the right to access the server and
            experience ultra-tight spreads for yourself. Start trading smarter
            and keep more of your profits!
          </p>
        </div>
        <div className="relative z-10 flex flex-col gap-4 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.15)] bg-[rgba(0,4,31,0.7)] p-6 backdrop-blur-sm">
          {credentials.map((credential) => (
            <div
              key={credential.label}
              className="flex items-center justify-between gap-3 rounded-xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-4 py-3"
            >
              <div>
                <span className="block text-xs text-[rgb(167,173,190)]">
                  {credential.label}
                </span>
                <span className="block break-all text-base font-medium text-white">
                  {credential.value}
                </span>
              </div>
              <CopyButton value={credential.value} />
            </div>
          ))}
          <a
            href="#"
            rel="nofollow noopener noreferrer"
            className="mt-2 rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-center text-base font-medium text-white"
          >
            Open Match Trade
          </a>
        </div>
      </div>
    </section>
  );
}
