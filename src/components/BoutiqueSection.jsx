
export default function BoutiqueSection() {
  return (
    <section
      id="boutique"
      className="py-[clamp(58px,7.5vw,110px)] max-[600px]:py-[clamp(48px,10vw,64px)]"
    >
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[1.15fr_.85fr]
        items-center gap-[clamp(26px,4.5vw,60px)] px-[clamp(18px,4vw,40px)]
        max-[960px]:grid-cols-1">

        <div className="reveal">
          <p className="mb-[14px] text-[12.5px] font-bold tracking-[.32em] text-[#8E6E2E]">
            من البوتيك
          </p>

          <h2 className="font-['Amiri',serif] text-[clamp(28px,4.2vw,46px)] leading-[1.3] tracking-[.2px] text-[#0A3A32]">
            مخمل أخضر، خشب دافئ، وتوقيع ذهبي
          </h2>

          <p className="mt-4 max-w-[54ch] text-[clamp(16px,1.6vw,18px)]">
            في البوتيك كراسي مخملية خضراء، وطاولة خشبية دافئة، ولافتة مضيئة تحمل
            شعار B.ONE، ورفوف مصفوفة بعلب خضراء.
          </p>

          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.95] text-[#1B2A26]/[.66]">
            وعلى الطاولة، العلب بألوانها: نبيتي، وردي، أزرق، وأخضر. لكل عطر
            علبته، ولكل علبة توقيعها الذهبي.
          </p>
        </div>

        <div className="reveal relative self-center border border-[#C6A15B]/45
          bg-white/[.55] p-[clamp(24px,3vw,34px)]
          shadow-[0_30px_60px_-50px_rgba(10,58,50,.6)]
          before:pointer-events-none before:absolute before:inset-2
          before:border before:border-[#C6A15B]/[.22]">

          <p className="font-['Amiri',serif] text-[17px] text-[#0A3A32]">
            على الطاولة والرفوف
          </p>

          <ul className="mt-[18px] flex list-none flex-col gap-3 p-0">
            <li className="flex items-center gap-[10px] text-[14.5px] text-[#1B2A26]/75">
              <span className="text-[9px] text-[#C6A15B]">◆</span>
              علب بأربعة ألوان
            </li>
            <li className="flex items-center gap-[10px] text-[14.5px] text-[#1B2A26]/75">
              <span className="text-[9px] text-[#C6A15B]">◆</span>
              شعار B1 الذهبي على كل علبة
            </li>
            <li className="flex items-center gap-[10px] text-[14.5px] text-[#1B2A26]/75">
              <span className="text-[9px] text-[#C6A15B]">◆</span>
              قارورة مسك هدية مع كل عطر
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
