
import WhatsAppIcon from "./WhatsAppIcon.jsx";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/212674648849"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="واتساب"
      className="fixed bottom-5 left-5 z-[70] hidden h-14 w-14 items-center
        justify-center rounded-full border border-[#C6A15B]/60 bg-[#0A3A32]
        text-[#F5EFE1] shadow-[0_14px_30px_-10px_rgba(7,42,36,.7)]
        max-[960px]:flex"
    >
      <WhatsAppIcon className="h-[26px] w-[26px]" />
    </a>
  );
}
