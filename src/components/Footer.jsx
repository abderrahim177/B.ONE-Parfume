
import Brand from "./Brand.jsx";

const links = [
  ["الهدية", "#gift"],
  ["من البوتيك", "#boutique"],
  ["لماذا نحن", "#why"],
  ["تواصلي معنا", "#contact"],
];

export default function Footer() {
  return (
    <footer className="bg-[#051E1A] pt-[50px] pb-6 text-[#F5EFE1]/70">
      <div
        className="mx-auto grid w-full max-w-[1180px] grid-cols-[1.2fr_1fr_1fr]
          gap-[30px] border-b border-[#C6A15B]/20 px-[clamp(18px,4vw,40px)]
          pb-8 max-[960px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-6"
      >
        <Brand footer />

        <nav className="flex flex-col gap-[9px] text-sm max-[600px]:flex-row max-[600px]:flex-wrap max-[600px]:gap-x-5 max-[600px]:gap-y-2">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="transition-colors hover:text-[#E3C88E]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-[9px] text-sm max-[600px]:flex-row max-[600px]:flex-wrap max-[600px]:gap-x-5 max-[600px]:gap-y-[6px]">
          <a
            href="tel:+212674648849"
            dir="ltr"
            className="transition-colors hover:text-[#E3C88E]"
          >
            06 74 64 88 49
          </a>

          <a
            href="https://www.instagram.com/b.oneparfums/"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="transition-colors hover:text-[#E3C88E]"
          >
            @b.oneparfums
          </a>
        </div>
      </div>

      <div
        className="mx-auto flex w-full max-w-[1180px] flex-wrap justify-between gap-[14px]
          px-[clamp(18px,4vw,40px)] pt-5 text-xs text-[#F5EFE1]/40"
      >
        <span>© {new Date().getFullYear()} B.ONE PARFUMS — الدعسوقة</span>
        <span>صفحة عرض تجريبية</span>
      </div>
    </footer>
  );
}
