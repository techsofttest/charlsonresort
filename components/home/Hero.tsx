"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { BookingForm } from "@/components/ui/BookingForm";
import { images } from "./data";

export function Hero() {
  return (
    <section className="relative z-30 flex min-h-[500px] items-center bg-charcoal sm:min-h-[540px] lg:min-h-[580px]">
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={images.hero}
          className="h-full w-full object-cover"
        >
          <source
            src="/hero/b1.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-12 pt-24 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mx-auto max-w-4xl text-center"
        >

          <h1
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-5xl font-medium leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Where the mist
            <br />meets stillness.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            Wake up to the mountains. Breathe in the stillness. <br />
            Discover a stay surrounded by the timeless beauty of Munnar.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10" id="booking">
          <BookingForm />
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden items-center gap-4 text-white/80 lg:flex">
        <span className="text-sm">Munnar, Kerala</span>
      </div>
    </section>
  );
}
