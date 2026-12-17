"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { images } from "@/components/home/data";

export function DiningStory() {
  return (
    <section className="overflow-hidden bg-cream py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1450px] gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative lg:col-span-5"
        >
          <div className="image-reveal relative h-[360px] overflow-hidden rounded-xl sm:h-[440px]">
            <img
              src={images.dining}
              alt="Charlson Resort dining table"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 w-1/2 rounded-xl border-[8px] border-cream sm:-right-8">
            <div className="image-reveal h-40 overflow-hidden rounded-lg sm:h-52">
              <img
                src={images.tea}
                alt="Freshly brewed Munnar tea"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="lg:col-span-6 lg:col-start-7"
        >
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-4xl font-medium leading-[1.02] tracking-tight text-charcoal sm:text-5xl"
          >
            Flavours shaped by the hills.
          </h2>
          <p
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="mt-6 font-display text-lg leading-8 text-muted sm:text-xl"
          >
            Every meal at Charlson Resort begins with fresh mountain produce,
            aromatic Kerala spices, and recipes passed down with care.
          </p>
          <p
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="mt-5 font-display text-lg leading-8 text-muted sm:text-xl"
          >
            Whether it is a slow breakfast overlooking the mist or a warm
            candlelit dinner, our kitchen brings comfort to every table.
          </p>
          <Button
            href="/contact"
            variant="tertiary"
            tone="dark"
            className="mt-9"
          >
            Reserve a table
            <ArrowUpRight size={18} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
