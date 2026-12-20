
import { useState } from "react";
import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

const links = [
  ["الهدية", "#gift"],
  ["اطلب الان", "#order"],
  ["لماذا نحن", "#why"],
  ["تواصلي معنا", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="top"
      dir="rtl"
      className="fixed top-0 left-0 z-[60] w-full
        border-b border-[#C6A15B]/30
        bg-[#FBF7EC]/90 backdrop-blur-[14px]"
    >
      <div className="mx-auto flex h-[82px] w-full max-w-[1180px]
        items-center justify-between px-[clamp(18px,4vw,40px)]">

        <Link
          to="/"
          className="shrink-0"
          aria-label="B.ONE PARFUMS"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </Link>

        {/* Desktop Links */}
        <nav
          className="flex items-center gap-[30px] text-[14.5px]
            font-bold text-[#1B2A26]/80 max-[960px]:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="relative py-[6px] transition-colors
                hover:text-[#0A3A32]
                after:absolute after:inset-x-0 after:bottom-0
                after:h-px after:origin-right after:scale-x-0
                after:bg-[#C6A15B] after:transition-transform
                after:duration-300 hover:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Mobile Button */}
        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="hidden cursor-pointer border-0 bg-transparent p-[10px]
            text-[#0A3A32] max-[960px]:block"
        >
          {open ? (
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav
        id="mobile-nav"
        className={`absolute right-0 left-0 top-full overflow-hidden
          border-b border-[#C6A15B]/40 bg-[#FBF7EC]
          transition-all duration-300 ease-in-out
          ${
            open
              ? "visible max-h-[300px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }
          min-[961px]:hidden`}
      >
        <div className="flex flex-col px-6 pb-4 pt-2">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="border-b border-[#C6A15B]/20 py-3
                text-[14px] font-bold text-[#1B2A26]
                transition-colors last:border-0
                hover:text-[#8E6E2E]"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
