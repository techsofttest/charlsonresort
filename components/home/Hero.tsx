"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Share2,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { gallery, images, testimonials } from "./data";

export function Hero() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const featuredReview = testimonials[reviewIndex];

  return (
    <section className="relative bg-white pb-12 pt-16 text-charcoal">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-start"
        >
          <div>
            <div className="mb-1.5 flex items-center gap-1 text-amber-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={14} fill="currentColor" />
              ))}
            </div>

            <h1
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="font-display text-3xl font-medium tracking-tight text-charcoal sm:text-4xl"
            >
              Charlson Resort, Munnar
            </h1>

            <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} className="shrink-0 text-sky-600" />
              <span>Munnar, Kerala, India –</span>
              <a
                href="#contact"
                className="font-semibold text-sky-600 hover:underline"
              >
                Great location - show map
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            <button
              type="button"
              aria-label="Share resort"
              className="flex h-10 w-10 items-center justify-center rounded-sm text-sky-600 transition hover:bg-sky-50"
            >
              <Share2 size={20} />
            </button>
            <Button href="/hotel" variant="primary" tone="dark" size="sm">
              Reserve
            </Button>
          </div>
        </motion.div>

        <div className="grid gap-3 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div className="image-reveal h-[260px] overflow-hidden rounded-xl sm:col-span-2 sm:h-[380px]">
                <img
                  src={images.hero}
                  alt="Charlson Resort Munnar"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
                <div className="image-reveal h-[140px] overflow-hidden rounded-xl sm:h-[186px]">
                  <img
                    src={images.room1}
                    alt="Deluxe Mountain Room"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="image-reveal h-[140px] overflow-hidden rounded-xl sm:h-[186px]">
                  <img
                    src={images.dining}
                    alt="Resort Dining"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-5 gap-2">
              {[
                images.mountain,
                images.room2,
                images.room3,
                images.tea,
              ].map((src, idx) => (
                <a
                  key={idx}
                  href="#gallery"
                  className="image-reveal h-20 overflow-hidden rounded-lg sm:h-24"
                >
                  <img
                    src={src}
                    alt={`Charlson Resort view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </a>
              ))}
              <button
                type="button"
                onClick={() => setModalIndex(0)}
                className="relative h-20 overflow-hidden rounded-lg text-left sm:h-24"
                aria-label="Open photo gallery modal"
              >
                <img
                  src={images.experience}
                  alt="More photos"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-xs font-bold text-white underline underline-offset-2 sm:text-sm">
                  +24 photos
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-line bg-white p-4">
              <div>
                <div className="border-b border-line pb-3">
                  <h3
                    style={{ fontFamily: '"Forum", Georgia, serif' }}
                    className="font-display text-2xl font-medium text-charcoal"
                  >
                    Guest Reflections
                  </h3>
                </div>

                <div className="py-4">
                  <p className="text-xs font-semibold text-charcoal">
                    Guests who stayed here loved
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="mt-2 text-xs leading-5 text-muted">
                        “{featuredReview.quote}”
                      </p>
                      <p className="mt-3 text-xs font-semibold text-charcoal">
                        {featuredReview.name} ·{" "}
                        <span className="font-normal text-muted">
                          {featuredReview.location}
                        </span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line pt-3 text-xs">
                <span className="font-semibold text-charcoal">
                  Check-in: 2:00 PM
                </span>
                <span className="text-muted">Check-out: 11:00 AM</span>
              </div>
            </div>

            <div className="relative h-44 overflow-hidden rounded-xl border border-line bg-cream">
              <iframe
                title="Map showing Munnar, Kerala"
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3928.923896242986!2d77.0412860750315!3d10.023138990083428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDAxJzIzLjMiTiA3N8KwMDInMzcuOSJF!5e0!3m2!1sen!2sin!4v1797419059419!5m2!1sen!2sin"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
                <Button
                  href="https://www.google.com/maps?q=10.023139,77.041286"
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  tone="dark"
                  size="sm"
                >
                  Show on map
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5"
            onClick={() => setModalIndex(null)}
          >
            <button
              type="button"
              aria-label="Close modal"
              className="absolute right-6 top-6 text-white"
              onClick={() => setModalIndex(null)}
            >
              <X size={28} />
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              className="absolute left-4 z-10 text-white sm:left-10"
              onClick={(e) => {
                e.stopPropagation();
                setModalIndex(
                  (modalIndex - 1 + gallery.length) % gallery.length
                );
              }}
            >
              <ChevronLeft size={34} />
            </button>

            <img
              src={gallery[modalIndex]}
              alt={`Charlson Resort photo ${modalIndex + 1}`}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              aria-label="Next photo"
              className="absolute right-4 z-10 text-white sm:right-10"
              onClick={(e) => {
                e.stopPropagation();
                setModalIndex((modalIndex + 1) % gallery.length);
              }}
            >
              <ChevronRight size={34} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
