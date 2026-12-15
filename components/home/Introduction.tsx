"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "./data";

export function Introduction() {
  return (
    <section id="resort" className="overflow-hidden bg-cream py-28 lg:py-36">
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
              src={images.mountain}
              alt="Green mountain landscape"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 w-1/2 rounded-xl border-[8px] border-cream sm:-right-8">
            <div className="image-reveal h-40 overflow-hidden rounded-lg sm:h-52">
              <img
                src={images.resort}
                alt="Beautiful resort surroundings"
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
            className="font-display text-2xl font-medium leading-[1.02] tracking-tight text-muted sm:text-2xl"
          >
            Some places stay with you.
          </h2>
          <p
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="mt-6 font-display text-lg leading-8 text-charcoal sm:text-3xl"
          >
            There is something different about the mountains. The cool air, the endless green, the quiet mornings and the feeling of having nowhere else to be.
          </p>
          <p
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="mt-5 font-display text-lg leading-8 text-charcoal sm:text-3xl"
          >
            Set against the enchanting landscapes of Munnar, Charlson Resort
            invites you to discover a more thoughtful kind of getaway.
            A place where every moment feels a little more meaningful.
          </p>
          <Button
            href="#experiences"
            variant="tertiary"
            tone="dark"
            className="mt-9"
          >
            Discover our story
            <ArrowUpRight size={18} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
