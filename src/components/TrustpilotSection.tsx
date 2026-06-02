interface Review {
  author: string;
  date: string;
  title: string;
  body: string;
}

const REVIEWS: readonly Review[] = [
  {
    author: "Lakshith",
    date: "3 May 2026",
    title: "Exceptional service and platform",
    body: "Customer service is outstanding, especially Ika, who went above and beyond to ensure all my questions were answered promptly and clearly. The platform is also very reliable and user-friendly, making the entire experience smooth and hassle-free. Highly recommended!",
  },
  {
    author: "KHALED MUHAMMAD",
    date: "21 April 2026",
    title: "Reliable and rewarding experience",
    body: "Their consistency is impressive! I’ve been trading with them for a few months, and my journey has been nothing short of excellent. After successfully passing their challenge by adhering to their rules and policies, I have received multiple payouts without any issues. This firm truly stands by their traders and demonstrates loyalty.",
  },
  {
    author: "Adeyemi Gbadamosi",
    date: "24 March 2026",
    title: "Breach email after passing the 10x challenge but later resolved",
    body: "After passing the 10x challenge, instead of receiving congratulatory message and how to claim my winnings, the system erroneously sent me a breach email. I emailed support, where IKA who attended to me was polite and responsive to my queries. My account details were requested which I provided, they looked into the matter and after a week, it was resolved and my winning were sent to me eventually.",
  },
  {
    author: "CY",
    date: "20 February 2026",
    title: "User-friendly platform, great experience",
    body: "After purchasing the $50K 2-step challenge on 19 Feb 2026, I discovered that FYFX uses a different platform than MT5, which I was more familiar with. However, after testing with small lot trades, I found the platform to be very intuitive and user-friendly. So far, the experience has been great, and I’m optimistic about completing the challenge successfully.",
  },
  {
    author: "Kingsley Ihedigbo Uche",
    date: "21 January 2026",
    title: "I recommend FundYourFX Prop Firm",
    body: "I have had various ugly experiences with different Prop Firms but coming to FundYourFX is such a blessing and reliving. I selected 10X Quest because the rules suit me very well. Although no system is 100% efficient, I can rate the customer service and the firm in general 95%. Very responsive customer service.",
  },
  {
    author: "Nhut Le",
    date: "10 January 2026",
    title: "IKA provides very dedicated support",
    body: "IKA provides very dedicated support. Although the payments can be a bit slow, they are still reliable and always pay out.",
  },
  {
    author: "Dan",
    date: "5 December 2025",
    title: "ANN was Awsome",
    body: "ANN was my Agent, she was easy to talk too and provided me with the information I was looking for",
  },
  {
    author: "Sérgio Cruz",
    date: "23 September 2025",
    title: "Great company",
    body: "Great company, the people on chat answer very quickly..The company pay for traders, they payd me all money.. is great company",
  },
  {
    author: "Noman Khan",
    date: "29 August 2025",
    title: "Customer Support",
    body: "Customer support is truly amazing, responded well on time ang got the answers which i was looking for. No hidden rules, Transparency at its best.",
  },
  {
    author: "片瀬順一",
    date: "20 August 2025",
    title: "Good support",
    body: "Natasha from support was very responsive and professional, which was greatly appreciated.",
  },
];

function StarIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="#FFFFFF"
      aria-hidden="true"
    >
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex w-[360px] shrink-0 flex-col gap-3 rounded-2xl border-[0.8px] border-[rgba(255,255,255,0.1)] bg-[rgba(34,80,239,0.1)] p-6">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="flex h-5 w-5 items-center justify-center bg-[#00B67A]"
          >
            <StarIcon />
          </span>
        ))}
      </div>
      <p className="text-base font-bold text-white">{review.title}</p>
      <p className="line-clamp-5 text-[15px] leading-[24px] text-[rgb(178,178,178)]">
        {review.body}
      </p>
      <div className="mt-auto">
        <p className="text-sm font-semibold text-white">{review.author}</p>
        <p className="text-xs text-[rgb(105,114,125)]">{review.date}</p>
      </div>
    </div>
  );
}

export function TrustpilotSection() {
  const track = [...REVIEWS, ...REVIEWS];

  return (
    <section className="overflow-hidden py-12">
      <div className="mx-auto max-w-[1140px] px-4 text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          Testimonials
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          What Our Traders Say About Us
        </h2>
      </div>
      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 [animation:fyfx-marquee-scroll_70s_linear_infinite] hover:[animation-play-state:paused]">
          {track.map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
