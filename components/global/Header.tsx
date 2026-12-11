"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);

      if (currentY <= 20) {
        setVisible(true);
      } else if (currentY < lastScrollY.current) {
        setVisible(true);
      } else if (currentY > lastScrollY.current) {
        setVisible(false);
      }

      lastScrollY.current = currentY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About us", "#resort"],
    ["Hotel", "#rooms"],
    ["Restaurant", "#dining"],
    ["Nearby attractions", "#attractions"],
    ["Gallery", "#gallery"],
    ["Facilities", "#experiences"],
    ["Contact us", "#contact"],
  ];

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        visible || menuOpen ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "border-b border-white/10 bg-charcoal/75 backdrop-blur-md"
          : "border-b border-white/20 bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 text-white sm:px-10 lg:px-16">
        <a href="#" className="relative z-50 flex items-center">
          <Image
            src="/logo/logo2.png"
            alt="Charlson Resort"
            width={240}
            height={98}
            priority
            className="h-16 w-auto object-contain brightness-0 invert sm:h-20"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-white/90 transition hover:text-gold-light"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+910000000000"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <Phone size={16} />
            Contact
          </a>
          <Button href="#booking" variant="primary" tone="light" size="md">
            Book your stay
          </Button>
        </div>

        <button
          className="relative z-50 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute left-0 top-full flex w-full flex-col gap-6 bg-charcoal px-7 py-9 text-white lg:hidden"
          >
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="font-display text-3xl"
              >
                {label}
              </a>
            ))}
            <Button
              href="#booking"
              variant="primary"
              tone="light"
              size="lg"
              onClick={() => setMenuOpen(false)}
              className="w-full"
            >
              Book your stay
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
