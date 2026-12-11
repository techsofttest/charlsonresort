"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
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
            <a
              href="tel:+910000000000"
              className="flex items-start gap-5 transition hover:text-gold"
            >
              <Phone className="mt-1 text-charcoal" size={22} />
              <div>
                <p className="text-sm text-muted">Call us</p>
                <p className="mt-1 text-lg font-semibold">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </a>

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
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative h-[460px] overflow-hidden bg-cream sm:h-[600px]"
        >
          <iframe
            title="Map showing Munnar, Kerala"
            src="https://www.google.com/maps?q=Munnar,Kerala,India&output=embed"
            className="absolute inset-0 h-full w-full border-0 grayscale-[20%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
