"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { BookingForm } from "@/components/ui/BookingForm";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pathname = usePathname();

  const links = [
    ["About us", "/about"],
    ["Hotel", "/hotel"],
    ["Restaurant", "/restaurant"],
    ["Nearby attractions", "/attractions"],
    ["Gallery", "/gallery"],
    ["Facilities", "/facilities"],
    ["Contact us", "/contact"],
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#003580] text-white">
      <div className="mx-auto max-w-[1450px] px-5 pt-3 pb-0 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="relative z-50 flex shrink-0 items-center">
            <Image
              src="/logo/logo2.png"
              alt="Charlson Resort"
              width={260}
              height={106}
              priority
              className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>

          <nav className="hidden flex-wrap items-center gap-1.5 lg:flex">
            {links.map(([label, href]) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={label}
                  href={href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border border-white/60 bg-white/15 text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <a
              href="tel:+918136939909"
              className="flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
            >
              <Phone size={16} />
              +91 81369 39909
            </a>
            <Button href="#booking" variant="primary" tone="light" size="sm">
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

        <div
          className={`relative z-20 mx-auto translate-y-1/2 rounded-2xl bg-white shadow-lg transition-all duration-300 origin-top ${
            scrolled ? "-mt-12 max-w-3xl scale-95" : "-mt-10 max-w-4xl scale-100"
          }`}
        >
          <BookingForm />
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute left-0 top-full flex w-full flex-col gap-5 bg-[#003580] px-7 py-8 text-white shadow-xl lg:hidden"
          >
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="font-display text-2xl"
              >
                {label}
              </Link>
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
