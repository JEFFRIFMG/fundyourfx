"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

interface ProgramItem {
  icon: string;
  title: string;
  desc: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "About Us", href: "/about/" },
  { label: "Affiliate", href: "/affiliate/" },
];

const programItems: ProgramItem[] = [
  {
    icon: "/images/fyfx-assets-icon-menu-1-step-evaluation.svg",
    title: "1-Step Evaluation",
    desc: "Pass once, get funded faster",
    href: "/program-1-step-evaluation/",
  },
  {
    icon: "/images/fyfx-assets-icon-menu-2-step-evaluation.svg",
    title: "2-Step Evaluation",
    desc: "Prove skill, unlock bigger capital",
    href: "/program-2-step-evaluation/",
  },
  {
    icon: "/images/fyfx-assets-icon-menu-instant-funding.svg",
    title: "Instant Funding",
    desc: "Skip steps, start earning today",
    href: "/program-instant-funding/",
  },
  {
    icon: "/images/fyfx-assets-icon-menu-10x-quest.svg",
    title: "10X Quest",
    desc: "Hit 1% profit, unlock a 10x reward",
    href: "/program-10x-quest/",
  },
];

const dashboardHref = "https://app.fundyourfx.io";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-[99] flex flex-col">
      {/* Promo banner */}
      <div className="flex h-14 w-full items-center justify-center bg-black px-4 text-center">
        <p className="text-xs font-medium leading-[26px] text-white lg:text-base">
          <span>ALL ACCOUNTS: 52% OFF</span>
          <span> + 90% Profit Split &amp; 150% Refund Bonus </span>
          <Link
            href="/#pricing"
            className="font-bold text-[rgb(122,151,247)] underline"
          >
            USE CODE: SUMMER50
          </Link>
        </p>
      </div>

      {/* Nav bar */}
      <div className="mx-auto mt-[10px] w-full max-w-[1140px] px-4">
        <div className="flex h-[63px] items-center justify-between gap-5 rounded-[16px] border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[linear-gradient(270deg,rgba(34,80,239,0.2)_0%,rgba(34,80,239,0)_100%)] p-[7px] backdrop-blur-[10px]">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/fyfx-v5-logo.png"
              alt="Fund Your FX"
              width={192}
              height={47}
              priority
              className="h-auto w-[150px] lg:w-[192px]"
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden flex-row items-center gap-5 lg:flex">
            {/* Home */}
            <li>
              <Link
                href="/"
                className="block py-2 text-base font-normal text-[rgb(122,151,247)]"
              >
                Home
              </Link>
            </li>

            {/* Programs dropdown */}
            <li className="group relative">
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-base font-normal text-white"
              >
                Programs
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:rotate-180"
                >
                  <path
                    d="M1 3L5 7L9 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="invisible absolute left-0 top-full z-50 min-w-[280px] translate-y-1 rounded-[12px] border-[0.8px] border-[rgba(255,255,255,0.2)] bg-[rgb(7,16,48)] p-2 opacity-0 backdrop-blur-[10px] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {programItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex flex-row items-center gap-[10px] rounded-lg px-3 py-[10px] transition-colors hover:bg-[rgba(33,81,242,0.15)]"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={40}
                      height={40}
                      className="shrink-0"
                    />
                    <span className="flex flex-col">
                      <span className="text-sm font-medium text-white">
                        {item.title}
                      </span>
                      <span className="text-xs text-[rgb(167,173,190)]">
                        {item.desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </li>

            {/* Standard links */}
            {navLinks
              .filter((link) => link.label !== "Home")
              .map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2 text-base font-normal text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

            {/* Dashboard pill */}
            <li>
              <Link
                href={dashboardHref}
                className="flex h-[39px] items-center gap-4 rounded-[50px] bg-[rgba(34,80,239,0.2)] py-[2px] pl-1 pr-4 text-base font-normal text-white shadow-[rgba(0,0,0,0.25)_0px_4px_16px_0px,rgba(34,80,239,0.15)_0px_2px_8px_0px,rgba(255,255,255,0.25)_0px_1px_0px_0px_inset,rgba(255,255,255,0.1)_0px_-1px_0px_0px_inset] transition-colors hover:bg-[rgba(33,81,242,0.15)]"
              >
                <Image
                  src="/images/fyfx-assets-icon-menu-dashboard-2.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="shrink-0 rounded-full"
                />
                Dashboard
              </Link>
            </li>
          </ul>

          {/* Right cluster (desktop) */}
          <div className="hidden items-center gap-5 lg:flex">
            {/* Language pill */}
            <button
              type="button"
              className="flex items-center gap-1 rounded-[50px] border-[0.8px] border-[rgba(255,255,255,0.1)] px-4 py-[9px] text-[13px] text-white"
            >
              EN
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 3L5 7L9 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* CTA */}
            <Link
              href="/#challengeSelection"
              className="whitespace-nowrap rounded-[999px] bg-[linear-gradient(rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-sm font-medium leading-[14px] text-white"
            >
              Start Challenge
            </Link>
          </div>

          {/* Hamburger (mobile) */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span className="block h-[2px] w-6 bg-white" />
            <span className="block h-[2px] w-6 bg-white" />
            <span className="block h-[2px] w-6 bg-white" />
          </button>
        </div>

        {/* Mobile panel */}
        {mobileOpen && (
          <div className="mt-2 rounded-xl border-[0.8px] border-[rgba(255,255,255,0.2)] bg-[rgb(7,16,48)] p-4 lg:hidden">
            <nav className="flex flex-col">
              <Link
                href="/"
                className="py-3 text-base text-[rgb(122,151,247)]"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>

              <span className="pt-3 text-base text-white">Programs</span>
              {programItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-[10px] py-3 pl-4"
                  onClick={() => setMobileOpen(false)}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="shrink-0"
                  />
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-white">
                      {item.title}
                    </span>
                    <span className="text-xs text-[rgb(167,173,190)]">
                      {item.desc}
                    </span>
                  </span>
                </Link>
              ))}

              {navLinks
                .filter((link) => link.label !== "Home")
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-3 text-base text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

              <Link
                href={dashboardHref}
                className="py-3 text-base text-white"
                onClick={() => setMobileOpen(false)}
              >
                Dashboard
              </Link>

              <Link
                href="/#challengeSelection"
                className="mt-3 whitespace-nowrap rounded-[999px] bg-[linear-gradient(rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-6 py-4 text-center text-sm font-medium leading-[14px] text-white"
                onClick={() => setMobileOpen(false)}
              >
                Start Challenge
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
