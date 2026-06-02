# InterviewsSection Specification
- **Target:** `src/components/InterviewsSection.tsx` (client — carousel)
- **Interaction model:** horizontal auto-advancing carousel (implement as CSS marquee, slower ~80s, pause on hover)

## Header (centered)
- h2 "Latest Trader Interviews" 42px/58px w700 `.fyfx-gradient-text`

## Carousel row (full-bleed, overflow hidden, faded edges)
- Slides: 369×206, rounded-2xl, gap/margin-right 16px, cover image, slight border rgba(255,255,255,0.1)
- Images (in order, /images/): fyfx-asset-trader-interviews-cover-17.jpg, -18.jpg, -19.jpg, -09.jpg, -01-1.jpg, -02.jpg, -03.jpg, -04.jpg, -05.jpg, -06.jpg, -07.jpg, -16.jpg
- Duplicate list 2x for seamless translateX(-50%) loop (fyfx-marquee-scroll keyframe, ~80s linear infinite)
- Hover on track: pause
