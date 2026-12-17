"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function RoomGalleryMosaic({
  photos,
  name,
}: {
  photos: string[];
  name: string;
}) {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => setModalIndex(0)}
          className="image-reveal h-[280px] overflow-hidden rounded-xl text-left sm:col-span-2 sm:h-[420px]"
          aria-label={`View ${name} photo 1`}
        >
          <img
            src={photos[0]}
            alt={name}
            className="h-full w-full object-cover"
          />
        </button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          <button
            type="button"
            onClick={() => setModalIndex(1)}
            className="image-reveal h-[140px] overflow-hidden rounded-xl text-left sm:h-[204px]"
            aria-label={`View ${name} photo 2`}
          >
            <img
              src={photos[1]}
              alt={`${name} interior`}
              className="h-full w-full object-cover"
            />
          </button>
          <button
            type="button"
            onClick={() => setModalIndex(2)}
            className="relative h-[140px] overflow-hidden rounded-xl text-left sm:h-[204px]"
            aria-label={`View all ${name} photos`}
          >
            <img
              src={photos[2]}
              alt={`${name} view`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-bold text-white underline underline-offset-4 sm:text-base">
              +24 photos
            </div>
          </button>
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
                  (modalIndex - 1 + photos.length) % photos.length
                );
              }}
            >
              <ChevronLeft size={34} />
            </button>

            <img
              src={photos[modalIndex]}
              alt={`${name} photo ${modalIndex + 1}`}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              aria-label="Next photo"
              className="absolute right-4 z-10 text-white sm:right-10"
              onClick={(e) => {
                e.stopPropagation();
                setModalIndex((modalIndex + 1) % photos.length);
              }}
            >
              <ChevronRight size={34} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
