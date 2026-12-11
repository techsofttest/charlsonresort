"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("main > section:first-child");
    const footer = document.querySelector("footer");

    let heroVisible = true;
    let footerVisible = false;

    const updateVisibility = () => {
      setVisible(!heroVisible && !footerVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) {
            heroVisible = entry.isIntersecting;
          } else if (entry.target === footer) {
            footerVisible = entry.isIntersecting;
          }
        }
        updateVisibility();
      },
      { threshold: 0.05 }
    );

    if (hero) observer.observe(hero);
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-full border border-neutral-300/60 bg-charcoal/85 p-[2px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-150%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_220deg,#b69a65_280deg,#d3bd91_320deg,#ffffff_345deg,transparent_360deg)]"
        />
        <div className="relative flex items-center gap-1.5 rounded-full bg-charcoal/95 p-1.5 text-white backdrop-blur-md">
          <a
            href="tel:+910000000000"
            aria-label="Call Charlson Resort"
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition hover:bg-white/10"
          >
            <Phone size={15} />
            <span>Call us</span>
          </a>
          <span className="h-5 w-px bg-white/15" />
          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <FaWhatsapp size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
