"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery } from "./data";

const columns = [
  { items: [0, 1, 2], direction: "up" as const, duration: 24 },
  { items: [3, 4, 0], direction: "down" as const, duration: 28 },
  { items: [2, 4, 1], direction: "up" as const, duration: 26 },
];

export function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  function changeImage(direction: number) {
    if (activeImage === null) return;
    setActiveImage(
      (activeImage + direction + gallery.length) % gallery.length
    );
  }

  return (
    <section id="gallery" className="bg-cream py-28 lg:py-36">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-12 space-y-4"
        >
          <SectionHeading
            eyebrow="A glimpse of Charlson"
            title="Moments worth keeping."
            description="Explore the atmosphere, landscapes and experiences that make a mountain escape memorable."
            split
          />
        </motion.div>

        <div className="grid h-[460px] grid-cols-1 gap-4 overflow-hidden sm:h-[560px] sm:grid-cols-3 sm:gap-5">
          {columns.map((col, colIdx) => {
            const loopItems = [...col.items, ...col.items];
            return (
              <div
                key={colIdx}
                className={`relative h-full overflow-hidden ${
                  colIdx > 0 ? "hidden sm:block" : ""
                }`}
              >
                <motion.div
                  animate={{
                    y: col.direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
                  }}
                  transition={{
                    duration: col.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex flex-col gap-4 sm:gap-5"
                >
                  {loopItems.map((imgIndex, idx) => (
                    <button
                      key={`${colIdx}-${idx}`}
                      onClick={() => setActiveImage(imgIndex)}
                      className="group image-reveal relative h-64 w-full shrink-0 overflow-hidden text-left sm:h-72"
                      aria-label={`Open gallery image ${imgIndex + 1}`}
                    >
                      <img
                        src={gallery[imgIndex]}
                        alt={`Charlson Resort gallery ${imgIndex + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute rounded-md bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-white text-charcoal opacity-0 transition group-hover:opacity-100">
                        <ArrowUpRight size={19} />
                      </span>
                    </button>
                  ))}
                </motion.div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            variant="secondary"
            tone="dark"
            size="md"
            onClick={() => setActiveImage(0)}
          >
            See more
            <ArrowUpRight size={17} />
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
            onClick={() => setActiveImage(null)}
          >
            <button
              aria-label="Close gallery"
              className="absolute right-6 top-6 text-white"
              onClick={() => setActiveImage(null)}
            >
              <X size={30} />
            </button>

            <button
              aria-label="Previous image"
              className="absolute left-4 z-10 text-white sm:left-10"
              onClick={(e) => {
                e.stopPropagation();
                changeImage(-1);
              }}
            >
              <ChevronLeft size={36} />
            </button>

            <img
              src={gallery[activeImage]}
              alt="Gallery preview"
              className="max-h-[85vh] max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              aria-label="Next image"
              className="absolute right-4 z-10 text-white sm:right-10"
              onClick={(e) => {
                e.stopPropagation();
                changeImage(1);
              }}
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
