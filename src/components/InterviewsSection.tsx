const INTERVIEW_IMAGES = [
  "fyfx-asset-trader-interviews-cover-17.jpg",
  "fyfx-asset-trader-interviews-cover-18.jpg",
  "fyfx-asset-trader-interviews-cover-19.jpg",
  "fyfx-asset-trader-interviews-cover-09.jpg",
  "fyfx-asset-trader-interviews-cover-01-1.jpg",
  "fyfx-asset-trader-interviews-cover-02.jpg",
  "fyfx-asset-trader-interviews-cover-03.jpg",
  "fyfx-asset-trader-interviews-cover-04.jpg",
  "fyfx-asset-trader-interviews-cover-05.jpg",
  "fyfx-asset-trader-interviews-cover-06.jpg",
  "fyfx-asset-trader-interviews-cover-07.jpg",
  "fyfx-asset-trader-interviews-cover-16.jpg",
] as const;

export function InterviewsSection() {
  const slides = [...INTERVIEW_IMAGES, ...INTERVIEW_IMAGES];

  return (
    <section className="py-12 overflow-hidden">
      <h2 className="text-[42px] leading-[58px] font-bold fyfx-gradient-text text-center mb-10">
        Latest Trader Interviews
      </h2>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-4 [animation:fyfx-marquee-scroll_80s_linear_infinite] hover:[animation-play-state:paused]">
          {slides.map((file, index) => (
            <div
              key={`${file}-${index}`}
              className="relative w-[369px] h-[206px] rounded-2xl overflow-hidden border-[0.8px] border-[rgba(255,255,255,0.1)] shrink-0"
            >
              <img
                src={`/images/${file}`}
                alt="Trader interview"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
