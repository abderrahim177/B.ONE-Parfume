
export default function Brand({ footer = false }) {
  return (
    <div
      className={`flex flex-col leading-none ${
        footer ? "footer-brand" : "wordmark"
      }`}
    >
      <span
        className={`font-['Great_Vibes',cursive] tracking-[.5px] ${
          footer
            ? "block text-[32px] text-[#E3C88E]"
            : "text-[34px] text-[#0A3A32]"
        }`}
      >
        B.One
      </span>

      <span
        className={`mt-[-4px] pr-[2px] font-['Cormorant_Garamond',serif] text-[10.5px] font-semibold tracking-[.52em] ${
          footer
            ? "mt-[2px] block text-white/55"
            : "text-[#8E6E2E]"
        }`}
      >
        PARFUMS
      </span>

      {footer && (
        <p className="mt-2 text-[13px] text-white/45">
          الدعسوقة — عطور · التوصيل لجميع المدن
        </p>
      )}
    </div>
  );
}
