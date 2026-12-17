"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { BookingForm } from "@/components/ui/BookingForm";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 80) return true;
        if (prev && y < 10) return false;
        return prev;
      });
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

  const pageMetaMap: Record<string, { title: string; description: string }> = {
    "/about": {
      title: "About Charlson Resort",
      description:
        "A tranquil mountain sanctuary in Munnar shaped by nature and warm Kerala hospitality.",
    },
    "/hotel": {
      title: "Rooms & Villas",
      description:
        "Thoughtfully crafted spaces with private balconies and misty hill views.",
    },
    "/restaurant": {
      title: "Restaurant & Dining",
      description:
        "Authentic Kerala flavours, estate teas, and unhurried mountain dining.",
    },
    "/attractions": {
      title: "Nearby Attractions",
      description:
        "Rolling tea estates, misty viewpoints, and waterfalls across Munnar.",
    },
    "/gallery": {
      title: "Resort Gallery",
      description:
        "Moments, landscapes, and quiet corners from Charlson Resort.",
    },
    "/facilities": {
      title: "Facilities & Experiences",
      description:
        "Everything you need for a restorative, unhurried stay in the hills.",
    },
    "/contact": {
      title: "Contact Us",
      description:
        "Reach out to our team for reservations, itineraries, and assistance.",
    },
    "/checkout": {
      title: "Complete Your Booking",
      description:
        "Review your room, select your dates, and confirm your Munnar stay.",
    },
  };

  const pageMeta =
    pageMetaMap[pathname] ??
    (pathname.startsWith("/hotel/")
      ? {
          title: "Room Details",
          description:
            "Explore room amenities, gallery views, and stay highlights.",
        }
      : null);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full bg-[#003580] text-white">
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
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${isActive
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
            <Button href="/hotel" variant="primary" tone="light" size="sm">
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

        {pageMeta && (
          <div
            className={`flex items-center justify-between gap-6 overflow-hidden transition-all duration-300 ${
              scrolled ? "max-h-0 opacity-0" : "max-h-32 pt-3 pb-5 opacity-100"
            }`}
          >
            <div>
              <p
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="font-display text-2xl font-medium text-white sm:text-3xl"
              >
                {pageMeta.title}
              </p>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                {pageMeta.description}
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-3 text-white/85 sm:flex">
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <MapPin size={15} />
                Munnar, Kerala
              </span>
              <span className="h-4 w-px bg-white/25" />
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/15 hover:text-white"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/15 hover:text-white"
              >
                <FaFacebookF size={13} />
              </a>
            </div>
          </div>
        )}

        <div
          className={`relative z-20 mx-auto translate-y-1/2 rounded-2xl bg-white shadow-lg transition-all duration-300 origin-top ${scrolled ? "-mt-12 max-w-3xl scale-95" : "-mt-10 max-w-4xl scale-100"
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
              href="/hotel"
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
