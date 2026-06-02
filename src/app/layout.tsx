import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  variable: "--font-rethink-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FundYourFX | Instant Funded Trader Accounts — No Evaluation Required",
  description:
    "Get Funded Instantly With FundYourFX. No Evaluation, No Consistency Rules, Fee Refunded After 3 Payouts. Join 220,000+ Traders in 160+ Countries. Start Today.",
  icons: {
    icon: [
      { url: "/seo/fyfx-v5-favicon-gradient-v2.svg", type: "image/svg+xml" },
      { url: "/seo/cropped-fyfx-v5-favicon-gradient-v2.png" },
    ],
    apple: "/seo/fyfx-v5-favicon-gradient-v2.svg",
  },
  openGraph: {
    images: ["/seo/logo-for-icon-fundyourfx-071-300x300-1.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rethinkSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
