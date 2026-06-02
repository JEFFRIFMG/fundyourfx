// Content structures observed on fundyourfx.io

export interface NavLink {
  label: string;
  href: string;
}

export interface NavDropdownItem extends NavLink {
  description?: string;
  iconSrc?: string;
}

export interface PayoutTickerItem {
  amount: string;
  name: string;
  countryCode: string; // flag svg in /images, e.g. "us"
  imageSrc: string;
}

export interface StepItem {
  step: string; // "Step 1"
  title: string;
  description: string;
}

export interface PricingPlan {
  /** Program tab, e.g. "1-Step", "2-Step", "Instant Funding", "10X Quest" */
  program: string;
  /** Variant inside a program, e.g. "1-Step Classic", "1-Step Pay After Pass" */
  variant: string;
  badge?: string; // e.g. "Most popular"
  /** Account size key, e.g. "$5K" */
  sizes: PricingSize[];
}

export interface PricingSize {
  size: string; // "$5K"
  price: string; // "$21"
  originalPrice?: string; // "$41"
  features: PricingFeature[];
  phases?: PricingPhase[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingPhase {
  label: string; // "Phase 1" | "Funded"
  rows: { label: string; value: string }[];
}

export interface PricingFeature {
  label: string;
  value: string;
}

export interface VideoTestimonial {
  name: string;
  amount: string;
  duration: string; // "0:42"
  quote: string;
  imageSrc: string;
  videoUrl?: string;
}

export interface TraderInterview {
  title: string;
  imageSrc: string;
  videoUrl?: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface StatItem {
  prefix?: string;
  value: string;
  suffix?: string;
  label: string;
}

export interface ComparisonRow {
  label: string;
  fyfx: string | boolean;
  others: string | boolean;
}

export interface TrustpilotReview {
  rating: number;
  title: string;
  body: string;
  author: string;
  date?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
