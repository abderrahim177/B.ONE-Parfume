
import { useEffect } from "react";

import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import GiftSection from "../components/GiftSection.jsx";
import OrderSection from "../components/OrderSection.jsx";
import Signature from "../components/Signature.jsx";
import WhySection from "../components/WhySection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Footer from "../components/Footer.jsx";
import FloatingWhatsApp from "../components/FloatingWhatsApp.jsx";

export default function HomePage() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => {
        el.classList.add("opacity-100", "translate-y-0");
      });
      return;
    }

    items.forEach((el) => {
      el.classList.add(
        "opacity-0",
        "translate-y-[22px]",
        "transition-all",
        "duration-[800ms]",
        "[transition-timing-function:cubic-bezier(.22,.61,.36,1)]"
      );
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(
              "opacity-0",
              "translate-y-[22px]"
            );

            entry.target.classList.add(
              "opacity-100",
              "translate-y-0"
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FBF7EC]
      font-['Almarai',sans-serif] text-[17px] leading-[1.85]
      text-[#1B2A26] antialiased max-[600px]:text-base">

      <Header />

      <main>
        <Hero />
        <Marquee />
        <GiftSection />
        <OrderSection />
        <Signature />
        <WhySection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
