"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto grid max-w-[1450px] gap-12 px-6 py-28 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-16 lg:py-36">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading
            eyebrow="Your mountain escape awaits"
            title="Let's make it memorable."
            description="Planning a weekend away, a family holiday or a quiet retreat? We'd love to help you plan your stay at Charlson Resort."
          />

          <div className="mt-12 space-y-7">
            <div className="flex items-start gap-5">
              <Phone className="mt-1 text-charcoal" size={22} />
              <div>
                <p className="text-sm text-muted">Call us</p>
                <div className="mt-1 flex flex-col gap-1 text-lg font-semibold">
                  <a href="tel:+914865263008" className="transition hover:text-gold">
                    +91 4865 263 008
                  </a>
                  <a href="tel:+919400007878" className="transition hover:text-gold">
                    +91 94000 07878
                  </a>
                  <a href="tel:+918136939909" className="transition hover:text-gold">
                    +91 81369 39909
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <MapPin className="mt-1 text-charcoal" size={23} />
              <div>
                <p className="text-sm text-muted">Find us</p>
                <p className="mt-1 text-lg font-semibold">
                  Munnar, Kerala, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <Clock className="mt-1 text-charcoal" size={22} />
              <div>
                <p className="text-sm text-muted">Reservations</p>
                <p className="mt-1 text-lg font-semibold">
                  Contact our team for assistance
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex rounded-md h-12 w-12 items-center justify-center border border-line transition hover:bg-charcoal hover:text-white"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex rounded-md h-12 w-12 items-center justify-center border border-line transition hover:bg-charcoal hover:text-white"
            >
              <FaFacebookF size={20} />
            </a>
            {!isContactPage && (
              <Button
                href="/contact"
                variant="secondary"
                tone="dark"
                size="md"
                className="ml-2"
              >
                Contact us
                <ArrowUpRight size={17} />
              </Button>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative h-[460px] overflow-hidden rounded-xl bg-cream sm:h-[600px]"
        >
          <iframe
            title="Map showing Charlson Resort, Munnar"
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3928.923896242986!2d77.0412860750315!3d10.023138990083428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDAxJzIzLjMiTiA3N8KwMDInMzcuOSJF!5e0!3m2!1sen!2sin!4v1797419059419!5m2!1sen!2sin"
            className="absolute inset-0 h-full w-full border-0 grayscale-[20%]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </motion.div>
      </div>
    </section>
  );
}
