
const reasons = [
  [
    "٠١",
    "مسك هدية مع كل عطر",
    "قارورة مسك صغيرة مزخرفة بالذهب تأتي مع كل عطر، بدون أي زيادة في الطلب.",
  ],
  [
    "٠٢",
    "التوصيل لجميع المدن",
    "نوصل طلبك إلى جميع المدن، كما هو مكتوب في حسابنا.",
  ],
  [
    "٠٣",
    "طلب مباشر عبر واتساب",
    "رسالة واحدة، ونتفق معك على التشكيلة وطريقة الوصول.",
  ],
];

export default function WhySection() {
  return (
    <section
      id="why"
      className="py-[clamp(58px,7.5vw,110px)] max-[600px]:py-[clamp(48px,10vw,64px)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(18px,4vw,40px)]">
        <div className="reveal mb-[clamp(28px,4vw,48px)] max-w-[660px]">
          <p className="mb-[14px] text-[12.5px] font-bold tracking-[.32em] text-[#8E6E2E]">
            لماذا نحن
          </p>

          <h2 className="font-['Amiri',serif] text-[clamp(28px,4.2vw,46px)] tracking-[.2px] text-[#0A3A32]">
            ثلاثة أسباب تجعل الطلب سهلاً
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-[clamp(20px,3vw,40px)] max-[960px]:grid-cols-1">
          {reasons.map(([num, title, desc]) => (
            <article
              key={num}
              className="reveal border-t border-[#C6A15B]/40 pt-[26px]"
            >
              <span className="mb-[14px] block font-['Amiri',serif] text-[17px] tracking-[.18em] text-[#C6A15B]">
                {num}
              </span>

              <h3 className="mb-[10px] font-['Amiri',serif] text-[clamp(20px,2.2vw,24px)] text-[#0A3A32]">
                {title}
              </h3>

              <p className="text-[14.5px] leading-[1.9] text-[#1B2A26]/[.66]">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
