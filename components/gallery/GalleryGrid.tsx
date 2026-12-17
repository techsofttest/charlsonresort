"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { allGalleryItems, categories } from "./data";

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? allGalleryItems
      : allGalleryItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <h2
              style={{ fontFamily: '"Forum", Georgia, serif' }}
              className="font-display text-3xl font-medium text-charcoal sm:text-4xl"
            >
              All photographs ({filteredItems.length})
            </h2>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? "bg-charcoal text-white"
                      : "border border-line bg-white text-charcoal hover:border-charcoal"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item, idx) => (
              <button
                key={`${item.title}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group image-reveal relative h-64 overflow-hidden rounded-xl bg-white text-left sm:h-72"
                aria-label={`View ${item.title} full size`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-white">
                      {item.category} · {item.date}
                    </span>
                    <p
                      style={{ fontFamily: '"Forum", Georgia, serif' }}
                      className="font-display text-xl"
                    >
                      {item.title}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-charcoal opacity-0 transition group-hover:opacity-100">
                    <Expand size={15} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeIndex !== null && filteredItems[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              aria-label="Close full view"
              className="absolute right-6 top-6 text-white"
              onClick={() => setActiveIndex(null)}
            >
              <X size={30} />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              className="absolute left-4 z-10 text-white sm:left-10"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + filteredItems.length) %
                    filteredItems.length
                );
              }}
            >
              <ChevronLeft size={36} />
            </button>

            <div
              className="flex max-h-[88vh] max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[activeIndex].src}
                alt={filteredItems[activeIndex].title}
                className="max-h-[78vh] max-w-full rounded-xl object-contain"
              />
              <p
                style={{ fontFamily: '"Forum", Georgia, serif' }}
                className="mt-4 font-display text-2xl text-white"
              >
                {filteredItems[activeIndex].title}
              </p>
            </div>

            <button
              type="button"
              aria-label="Next image"
              className="absolute right-4 z-10 text-white sm:right-10"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % filteredItems.length);
              }}
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
