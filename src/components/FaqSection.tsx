import { AccordionPlusIcon, AccordionMinusIcon } from "@/components/icons";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What is FundYourFX?",
    answer:
      "FundYourFX is a reputable prop trading firm with outstanding ratings on Trustpilot, TrustIndex, and Google Reviews. Founded in 2021 and based in Hong Kong, we stand out by offering both instant funding and challenge accounts, catering to different trading preferences. Traders can secure funding of up to $3 million without the need for a trading challenge or choose our challenge account to demonstrate their skills. We provide zero liability for losses, a highly competitive profit-sharing model of up to 95%, and a one-time fee that is refunded after successfully completing either three payouts or payouts totaling 24% of their profit share, whichever is higher.",
  },
  {
    question: "Are there any countries where trading is restricted?",
    answer:
      "While trading with us is generally available worldwide, it’s important to stay updated on your local regulations. Due to regulatory constraints, we do not permit trading from the North Korea and Iran. This includes using IP addresses from these locations.",
  },
  {
    question: "What type of account do we trade with?",
    answer:
      "We offer instant simulated virtual funding accounts that replicate live market conditions. Additionally, we provide an Evaluation Phase account for traders looking to refine their skills. All references to “funded” accounts are strictly about virtual funding. Our services are for educational purposes and are not intended as investment advice or recommendations.",
  },
  {
    question: "How does FundYourFX make money?",
    answer:
      "We earn through consistent and profitable traders managing our capital, provided by institutional investors. Our goal is to establish long-term partnerships with skilled traders. Unlike other firms, we don’t profit from failed trading challenges with unrealistic targets. Accepted traders start with an Instant Funded Virtual Account.",
  },
  {
    question:
      "What is the legal relationship between the trader and FundYourFX?",
    answer:
      "Upon acceptance, traders sign a contract agreement with FundYourFX, which governs the legal relationship. This contract is a binding document.",
  },
];

export function FaqSection() {
  return (
    <section className="mx-auto max-w-[860px] px-4 py-12">
      <div className="text-center">
        <span className="inline-block rounded-[52px] bg-[rgba(34,80,239,0.1)] px-3 py-2 text-base font-bold leading-4 text-[rgb(178,178,178)] shadow-[0_4px_16px_rgba(0,0,0,0.25),0_2px_8px_rgba(34,80,239,0.15),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(255,255,255,0.1)]">
          FAQ’s
        </span>
        <h2 className="fyfx-gradient-text mt-4 text-[42px] font-bold leading-[58px]">
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-lg leading-[30px] text-[rgb(167,173,190)]">
          Answers to common questions about our services, processes, and what
          sets us apart.
        </p>
      </div>
      <div className="mt-10">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group mb-4 rounded-lg border-[0.8px] border-[rgba(255,255,255,0.2)]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-base font-medium text-white [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span>
                <AccordionPlusIcon className="h-3.5 w-3.5 group-open:hidden" />
                <AccordionMinusIcon className="hidden h-3.5 w-3.5 group-open:block" />
              </span>
            </summary>
            <p className="px-6 pb-5 text-base leading-[26px] text-[rgb(178,178,178)]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
