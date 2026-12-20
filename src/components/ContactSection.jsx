
import WhatsAppIcon from "./WhatsAppIcon.jsx";

export default function ContactSection() {
  const msg = encodeURIComponent(
    "السلام عليكم، أرغب في معرفة التشكيلة المتوفرة والأسعار."
  );

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#0A3A32] py-[clamp(58px,7.5vw,110px)] text-center
        before:absolute before:inset-0 before:-z-10 before:bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2770%27 height=%2770%27%3E%3Cpath d=%27M35 8l7 14 14 7-14 7-7 14-7-14-14-7 14-7z%27 fill=%27none%27 stroke=%27%23E3C88E%27 stroke-width=%27.6%27 opacity=%27.3%27/%3E%3C/svg%3E')]
        before:opacity-[.55] max-[600px]:py-[clamp(48px,10vw,64px)]"
    >
      <div className="mx-auto flex max-w-[660px] flex-col items-center px-[clamp(18px,4vw,40px)]">
        <p className="mb-[14px] text-[12.5px] font-bold tracking-[.32em] text-[#E3C88E]">
          تواصلي معنا
        </p>

        <h2 className="mb-4 font-['Amiri',serif] text-[clamp(28px,4.2vw,46px)] text-[#F5EFE1]">
          اطلبي عطرك الآن
        </h2>

        <p className="mb-8 text-base text-[#F5EFE1]/80">
          أرسلي لنا رسالة على واتساب، ونخبرك بالتشكيلة المتوفرة والأسعار.
        </p>

        <a
          href={`https://wa.me/212674648849?text=${msg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-[10px] whitespace-nowrap
            bg-gradient-to-br from-[#E9D19B] via-[#C6A15B] to-[#8E6E2E]
            px-11 py-[18px] text-[17px] font-bold text-[#20180A]
            shadow-[0_16px_36px_-20px_rgba(0,0,0,.7)] transition hover:-translate-y-0.5"
        >
          <WhatsAppIcon />
          واتساب
        </a>

        <div className="mt-[30px] flex flex-wrap items-center justify-center gap-3 text-sm text-[#F5EFE1]/70">
          <a
            href="tel:+212674648849"
            dir="ltr"
            className="font-bold text-[#E3C88E] hover:underline"
          >
            06 74 64 88 49
          </a>

          <span className="text-[8px] text-[#C6A15B]/60">◆</span>
          <span>التوصيل لجميع المدن</span>
          <span className="text-[8px] text-[#C6A15B]/60">◆</span>

          <a
            href="https://www.instagram.com/b.oneparfums/"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-bold text-[#E3C88E] hover:underline"
          >
            @b.oneparfums
          </a>
        </div>
      </div>
    </section>
  );
}
