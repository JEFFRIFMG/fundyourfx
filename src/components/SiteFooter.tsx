"use client";

import type { FormEvent } from "react";

import {
  SocialDiscordIcon,
  SocialFacebookIcon,
  SocialInstagramIcon,
  SocialLinkedinIcon,
  SocialXIcon,
  SocialYoutubeIcon,
  StarRatingIcon,
} from "@/components/icons";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Fund-Your-FX-103841501632231",
    Icon: SocialFacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fundyourfx/",
    Icon: SocialInstagramIcon,
  },
  {
    label: "Youtube",
    href: "https://www.youtube.com/channel/UCyWVAAu3yrDrZKSvrcD8loA",
    Icon: SocialYoutubeIcon,
  },
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/company/70461640/",
    Icon: SocialLinkedinIcon,
  },
  {
    label: "X",
    href: "https://twitter.com/FundYourFX",
    Icon: SocialXIcon,
  },
  {
    label: "Discord",
    href: "https://discord.gg/EcwR4jTknZ",
    Icon: SocialDiscordIcon,
  },
];

const navColumns = [
  {
    heading: "Main",
    links: [
      { label: "Home", href: "/" },
      { label: "Growth Plan", href: "/growth-plan/" },
      { label: "Programs", href: "/#challengeSelection" },
      { label: "Dashboard", href: "https://app.fundyourfx.io/" },
      { label: "About Us", href: "/about/" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog & Trading Guides", href: "/blog/" },
      { label: "FAQs & Helpdesk", href: "/faqs/" },
      { label: "Charity Program", href: "/charity-program/" },
    ],
  },
  {
    heading: "Partnership",
    links: [
      { label: "Affiliate Program", href: "/affiliate" },
      { label: "Investor Relations", href: "/investor-relations/" },
      { label: "White Label Solution", href: "/whitelabel-solutions/" },
    ],
  },
];

export function SiteFooter() {
  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <footer className="mx-auto max-w-[1140px] px-4 pt-16 pb-8">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/fyfx-v5-logo.png" alt="FundYourFX" className="h-10 w-auto" />
          <div className="mt-4 flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <StarRatingIcon key={index} className="h-4 w-4 text-[rgb(122,151,247)]" />
            ))}
            <span className="text-sm text-[rgb(167,173,190)]">4.7/5 From 3,602 Customers</span>
          </div>
          <div className="mt-6">
            <span className="text-base font-semibold text-white">Subscribe to our newsletter</span>
            <form className="mt-3 flex gap-2" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Email"
                className="flex-1 rounded-full border-[0.8px] border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] px-4 py-3 text-base text-white outline-none placeholder:text-[rgb(105,114,125)]"
              />
              <button
                type="submit"
                className="rounded-full bg-[linear-gradient(180deg,rgb(76,117,225)_0%,rgb(33,81,242)_100%)] px-5 py-3 text-base font-medium text-white transition-colors hover:bg-[rgb(19,224,179)] hover:shadow-[0_0_10px_rgba(19,224,179,0.8)]"
              >
                Submit
              </button>
            </form>
          </div>
          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {navColumns.map((column) => (
          <div key={column.heading}>
            <h3 className="mb-4 text-base font-bold text-white">{column.heading}</h3>
            <div className="flex flex-col gap-3">
              {column.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base text-[rgb(167,173,190)] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-4">
        <p className="text-[13px] leading-[22px] text-[rgb(105,114,125)]">
          We offer to our clients virtual demo accounts where live market conditions are simulated
          and any reference to ‘funded’ used on our website or in any of our terms and conditions is
          a reference to virtual funding, only. None of the services we provide to you can be
          considered investment services or recommendations and none of our employees, staff, or
          representatives are authorised to provide investment advice or recommendations. All
          information provided on our website is intended solely for educational purposes related to
          trading on the financial markets and does not serve as specific investment advice,
          business recommendation, investment analysis or similar general recommendation regarding
          the trading of any investment instruments.
        </p>
        <p className="text-[13px] leading-[22px] text-[rgb(105,114,125)]">
          All accounts offered by FundYourFX are virtual demo accounts and all services are provided
          in a simulated environment. We are not a broker and no real financial instruments are
          bought or sold. All references to “funded” or “funding” refer to virtual funding only.
          FundYourFX does not in any way provide investment, financial, tax or trading advice. Our
          services are solely for educational and evaluation purposes and do not constitute a
          recommendation or solicitation to trade any financial instrument. Our services are not
          available to residents of Hong Kong, North Korea or Iran. For full details, please refer
          to our Terms of Service.
        </p>
        <p className="text-[13px] leading-[22px] text-[rgb(105,114,125)]">
          FYFX Capital LTD.- Hong Kong Registrered company number : 75280952-000
        </p>
      </div>

      <div className="mt-8 border-t border-[rgba(255,255,255,0.1)] pt-6 text-center text-sm text-[rgb(105,114,125)]">
        © 2026 FundYourFX • All rights reserved
      </div>
    </footer>
  );
}
