import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {

  return (
    <footer className="relative overflow-hidden bg-[#3d2e1a] text-white">
      <div className="mx-auto max-w-[1450px] px-6 pt-20 pb-10 sm:px-10 lg:px-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start">
            <Image
              src="/logo/logo3.png"
              alt="Charlson Resort"
              width={320}
              height={132}
              className="h-28 w-auto object-contain sm:h-32"
            />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
              A serene mountain escape in Munnar, crafted for slow mornings and
              memorable stays.
            </p>
            <Button
              href="#resort"
              variant="secondary"
              tone="light"
              size="sm"
              className="mt-6"
            >
              About us
              <ArrowUpRight size={15} />
            </Button>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium text-white/50">
              Join the conversation
            </h3>
            <ul className="space-y-3 text-base text-white/85">
              <li>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold-light"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold-light"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold-light"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium text-white/50">
              Discover more
            </h3>
            <ul className="space-y-3 text-base text-white/85">
              <li>
                <a href="#resort" className="transition hover:text-gold-light">
                  The Resort
                </a>
              </li>
              <li>
                <a href="#rooms" className="transition hover:text-gold-light">
                  Accommodation
                </a>
              </li>
              <li>
                <a
                  href="#experiences"
                  className="transition hover:text-gold-light"
                >
                  Experiences
                </a>
              </li>
              <li>
                <a href="#dining" className="transition hover:text-gold-light">
                  Dining
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-gold-light">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium text-white/50">
              Find out more
            </h3>
            <ul className="space-y-3 text-base text-white/85">
              <li>
                <a href="#resort" className="transition hover:text-gold-light">
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#attractions"
                  className="transition hover:text-gold-light"
                >
                  Attractions
                </a>
              </li>
              <li>
                <a href="#booking" className="transition hover:text-gold-light">
                  Reservations
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-gold-light">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-gold-light">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium text-white/50">
              Get in touch
            </h3>
            <ul className="space-y-3 text-base text-white/85">
              <li>
                <a href="#contact" className="transition hover:text-gold-light">
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="tel:+918136939909"
                  className="transition hover:text-gold-light"
                >
                  +91 81369 39909
                </a>
              </li>
              <li>
                <a
                  href="tel:+914865263008"
                  className="transition hover:text-gold-light"
                >
                  +91 4865 263 008
                </a>
              </li>
              <li>
                <a
                  href="tel:+919400007878"
                  className="transition hover:text-gold-light"
                >
                  +91 94000 07878
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@charlsonresort.com"
                  className="transition hover:text-gold-light"
                >
                  info@charlsonresort.com
                </a>
              </li>
              <li className="text-white/60">Munnar, Kerala, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden text-center">
          <p
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-[18vw] leading-[0.82] tracking-[0.06em] text-white/[0.04] sm:text-[17vw] lg:text-[230px]"
          >
            CHARLSON
          </p>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Charlson Resort. All rights reserved.</p>
          <a
            href="https://www.techsoftweb.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal transition-colors hover:underline underline-offset-4"
          >
            Web Design Company Techsoft
          </a>
        </div>
      </div>
    </footer>
  );
}
