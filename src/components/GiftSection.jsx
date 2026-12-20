export default function GiftSection() {
  const msg = encodeURIComponent(
    "السلام عليكم، أرغب في معرفة تفاصيل الهدية وقارورة المسك والأسعار.",
  );

  return (
    <section
      id="gift"
      className="relative isolate overflow-hidden bg-[#0A3A32] py-[clamp(58px,7.5vw,110px)]
        text-[#F5EFE1] before:absolute before:inset-0 before:-z-10
        before:bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2770%27 height=%2770%27%3E%3Cpath d=%27M35 8l7 14 14 7-14 7-7 14-7-14-14-7 14-7z%27 fill=%27none%27 stroke=%27%23E3C88E%27 stroke-width=%27.6%27 opacity=%27.3%27/%3E%3C/svg%3E')]
        before:opacity-60 max-[600px]:py-[clamp(48px,10vw,64px)]"
    >
      <div
        className="relative mx-auto grid w-full max-w-[1180px] grid-cols-[1.1fr_.9fr]
        items-center gap-[clamp(30px,5vw,66px)] px-[clamp(18px,4vw,40px)]
        max-[960px]:grid-cols-1 max-[960px]:gap-[34px]"
      >
        <div className="reveal">
          <p className="mb-[14px] text-[12.5px] font-bold tracking-[.32em] text-[#E3C88E]">
            الهدية
          </p>

          <h2 className="mb-5 font-['Amiri',serif] text-[clamp(28px,4.2vw,46px)] leading-[1.3] text-[#F5EFE1]">
            مع كل عطر،
            <br />
            قارورة مسك هدية
          </h2>

          <p className="max-w-[54ch] text-[clamp(16px,1.6vw,18px)] text-[#F5EFE1]/[.88]">
            مع كل عطر تطلبينه، قارورة مسك صغيرة مزخرفة بالذهب تأتي معه هدية من
            عندنا، بغطاء مذهّب وشرابة.
          </p>

          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.95] text-[#F5EFE1]/[.62]">
            وعلبة الهدية الكبيرة تجمع ثلاثة عطور مع قارورة المسك في صندوق مخملي
            نبيتي، بتوقيع B.ONE الذهبي على الغطاء.
          </p>

          <a
            href={`https://wa.me/212674648849?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-[10px]
              border border-transparent bg-gradient-to-br from-[#E9D19B] via-[#C6A15B] to-[#8E6E2E]
              px-7 py-[15px] text-[15px] font-bold text-[#20180A]
              shadow-[0_16px_36px_-20px_rgba(0,0,0,.7)] transition hover:-translate-y-0.5"
          >
            اسألي عن الهدية
          </a>
        </div>

        
<figure className="reveal mx-auto w-full max-w-[280px]
  max-[960px]:order-first max-[960px]:max-w-[250px]">

  <img
    src="/assets/WhatsApp Image 2026-12-20 at 01.25.16.jpeg"
    alt="قارورة المسك"
    loading="lazy"
    className="block aspect-[4/3] w-full object-cover
      border border-[#C6A15B]/55
      shadow-[0_22px_44px_-32px_rgba(0,0,0,.9)]"
  />

  <figcaption className="mt-2 text-center text-[11px]
    text-[#E3C88E]">
    B.ONE PARFUMS
  </figcaption>
</figure>

      </div>
    </section>
  );
}
