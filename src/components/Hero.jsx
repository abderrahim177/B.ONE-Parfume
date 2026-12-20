
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/WhatsApp Image 2026-12-19 at 00.24.42.jpeg",
    alt: "علبتا B.ONE الخضراء والوردية، وأمامهما قارورتان وقارورتان صغيرتان من المسك على رخام فاتح",
  },
  {
    src: "/assets/WhatsApp Image 2026-12-19 at 00.24.43 (1).jpeg",
    alt: "علبة B.ONE الوردية وقارورتها وقارورة المسك الصغيرة على حرير وردي بين الورد",
  },
  {
    src: "/assets/WhatsApp Image 2026-12-19 at 00.24.43.jpeg",
    alt: "علب B.ONE الخضراء وقارورتها وقارورة المسك الصغيرة على مخمل أخضر",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (number) => {
    setIndex((number + slides.length) % slides.length);
  };

  return (
    <section
      className="relative mt-20 isolate overflow-hidden
        py-[clamp(38px,4.5vw,65px)] pb-[clamp(48px,6vw,86px)]
        before:pointer-events-none before:absolute before:inset-0
        before:bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2770%27 height=%2770%27%3E%3Cpath d=%27M35 8l7 14 14 7-14 7-7 14-7-14-14-7 14-7z%27 fill=%27none%27 stroke=%27%23C6A15B%27 stroke-width=%27.6%27 opacity=%27.35%27/%3E%3C/svg%3E')]
        before:opacity-55
        max-[600px]:py-[28px] max-[600px]:pb-[45px]"
    >
      <div
        className="relative mx-auto grid w-full max-w-[1180px]
          grid-cols-2 items-center gap-[clamp(24px,3vw,38px)]
          px-[clamp(18px,4vw,40px)]
          max-[960px]:grid-cols-1 max-[960px]:gap-[34px]
          max-[600px]:gap-7"
      >
        {/* Text and order */}
        <div className="reveal min-w-0">
          <p
            className="mb-6 inline-block rounded-full border border-[#C6A15B]/40
              px-[18px] py-[7px] text-[12.5px] font-bold tracking-[.26em]
              text-[#12503F]"
          >
            عطور · B.ONE PARFUMS
          </p>

          <h1
            className="font-['Amiri',serif] text-[clamp(34px,5vw,62px)]
              leading-[1.24] text-[#1B2A26]"
          >
            بين قصيدةٍ تُكتب،
            <br />
            وطفلةٍ تحلم،
            <br />
            و<span className="text-[#0A3A32]">دعسوقةٍ تفوح عطراً</span>
          </h1>

          <p
            className="mt-[18px] font-['Cormorant_Garamond',serif]
              text-[clamp(15px,1.8vw,19px)] italic tracking-[.16em]
              text-[#8E6E2E]"
          >
            So unique, so mine
          </p>

          <p
            className="mt-[10px] font-['Amiri',serif]
              text-[clamp(17px,2vw,21px)] text-[#1B2A26]/70"
          >
            أروي حكايتي… قارورةً بعد قارورة.
          </p>

          {/* Order button */}
          <div className="mt-8">
            <a
              href="#order"
              className="group relative inline-flex items-center justify-center
                gap-3 overflow-hidden border border-[#C6A15B]
                bg-gradient-to-br from-[#E9D19B] via-[#C6A15B] to-[#8E6E2E]
                px-8 py-3.5 text-[15px] font-bold text-[#20180A]
                shadow-[0_12px_30px_-12px_rgba(142,110,46,.65)]
                transition-all duration-300 ease-out
                hover:-translate-y-1
                hover:shadow-[0_18px_35px_-12px_rgba(142,110,46,.7)]
                active:translate-y-0 active:scale-95"
            >
              <span
                className="absolute inset-0 -translate-x-full
                  bg-gradient-to-r from-transparent via-white/35 to-transparent
                  transition-transform duration-700 group-hover:translate-x-full"
              />

              <span className="relative">اطلب الآن</span>

              <span
                className="relative text-lg transition-transform duration-300
                  group-hover:-translate-x-1"
              >
                ←
              </span>
            </a>
          </div>

          <ul
            className="mt-10 flex list-none gap-[clamp(18px,3.5vw,40px)]
              border-t border-[#C6A15B]/40 pt-5
              max-[600px]:mt-7 max-[600px]:flex-wrap
              max-[600px]:gap-x-[26px] max-[600px]:gap-y-4
              max-[600px]:pt-4"
          >
            <li className="flex flex-col gap-[2px]">
              <strong className="font-['Amiri',serif] text-[clamp(19px,2.2vw,24px)] font-bold text-[#0A3A32]">
                مسك
              </strong>
              <span className="text-[12.5px] text-[#1B2A26]/55">
                هدية مع كل عطر
              </span>
            </li>

            <li className="flex flex-col gap-[2px]">
              <strong className="font-['Amiri',serif] text-[clamp(19px,2.2vw,24px)] font-bold text-[#0A3A32]">
                كل المدن
              </strong>
              <span className="text-[12.5px] text-[#1B2A26]/55">
                التوصيل
              </span>
            </li>

            <li className="flex flex-col gap-[2px]">
              <strong className="font-['Amiri',serif] text-[clamp(19px,2.2vw,24px)] font-bold text-[#0A3A32]">
                224 ألف
              </strong>
              <span className="text-[12.5px] text-[#1B2A26]/55">
                متابِعة على إنستغرام
              </span>
            </li>
          </ul>
        </div>

        {/* Image slider */}
        <div
          className="reveal mx-auto w-full min-w-0 max-w-[560px] self-center
            max-[960px]:order-first max-[960px]:max-w-[620px]
            max-[600px]:max-w-full"
          style={{
            "--accent":
              index === 1 ? "#A02040" : index === 2 ? "#072A24" : "#0A3A32",
            "--accent-soft":
              index === 1
                ? "rgba(160,32,64,.4)"
                : index === 2
                  ? "rgba(7,42,36,.45)"
                  : "rgba(10,58,50,.4)",
          }}
        >
          <div
            className="group relative aspect-[4/5] w-full touch-pan-y
              overflow-hidden border border-[#C6A15B]/55 bg-[#072A24]
              shadow-[0_36px_64px_-48px_rgba(10,58,50,.95)]
              after:absolute after:inset-x-0 after:bottom-0 after:h-[2px]
              after:bg-[var(--accent-soft)] after:transition-colors
              after:duration-700"
            role="region"
            aria-roledescription="carousel"
            aria-label="صور المنتجات"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* Slides */}
            <div className="absolute inset-0 h-full w-full">
              {slides.map((slide, i) => (
                <figure
                  key={slide.src}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 m-0 h-full w-full
                    transition-opacity duration-[900ms]
                    ${i === index ? "opacity-100" : "opacity-0"}`}
                >
                  <img
                    src={slide.src}
                    width="1408"
                    height="1760"
                    alt={slide.alt}
                    fetchPriority={i === 0 ? "high" : undefined}
                    loading={i === 0 ? "eager" : "lazy"}
                    className={`block h-full w-full object-cover object-center
                      transition-transform duration-[5400ms]
                      [transition-timing-function:cubic-bezier(.22,.61,.36,1)]
                      ${i === index ? "scale-100" : "scale-[1.05]"}`}
                  />
                </figure>
              ))}
            </div>

            {/* Previous arrow */}
            <button
              type="button"
              aria-label="الصورة السابقة"
              onClick={() => go(index - 1)}
              className="absolute top-1/2 left-[10px] z-10
                grid h-[42px] w-[42px] -translate-y-1/2
                place-items-center rounded-full
                border border-[#F5EFE1]/55 bg-[#072A24]/60
                text-[#F5EFE1] opacity-0 backdrop-blur-[5px]
                transition-all duration-300
                hover:scale-110 hover:bg-[#072A24]/90
                group-hover:opacity-100
                focus-visible:opacity-100 focus-visible:outline-2
                focus-visible:outline-[#C6A15B]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current stroke-[1.7]"
              >
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Next arrow */}
            <button
              type="button"
              aria-label="الصورة التالية"
              onClick={() => go(index + 1)}
              className="absolute top-1/2 right-[10px] z-10
                grid h-[42px] w-[42px] -translate-y-1/2
                place-items-center rounded-full
                border border-[#F5EFE1]/55 bg-[#072A24]/60
                text-[#F5EFE1] opacity-0 backdrop-blur-[5px]
                transition-all duration-300
                hover:scale-110 hover:bg-[#072A24]/90
                group-hover:opacity-100
                focus-visible:opacity-100 focus-visible:outline-2
                focus-visible:outline-[#C6A15B]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current stroke-[1.7]"
              >
                <path
                  d="M15 5l-7 7 7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Slider dots */}
          <div
            className="mt-4 flex justify-center gap-[11px]
              max-[600px]:mt-3 max-[600px]:gap-[9px]"
            role="tablist"
            aria-label="اختيار الصورة"
          >
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`الصورة ${i + 1}`}
                onClick={() => go(i)}
                className={`h-[9px] w-[9px] rounded-full
                  border border-[#C6A15B]/80
                  transition-all duration-[450ms]
                  ${
                    i === index
                      ? "scale-[1.3] border-[#0A3A32] bg-[#0A3A32]"
                      : "bg-transparent"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}