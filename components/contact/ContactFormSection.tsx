"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { images } from "@/components/home/data";

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className="font-display text-4xl font-medium text-charcoal sm:text-5xl"
          >
            Send us a message
          </h2>
          <p className="max-w-md text-sm leading-7 text-muted sm:text-base md:text-right">
            Share your preferred dates or questions and our reservations team
            will get back to you shortly.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-stretch">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-xl border border-line bg-white p-6 sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91"
                className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal">
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="Tell us about your stay dates, room preference, or any special requests..."
                className="w-full rounded-lg border border-line bg-cream/40 px-4 py-3 text-sm text-charcoal outline-none focus:border-charcoal"
              />
            </div>

            <Button type="submit" variant="primary" tone="dark" size="md">
              Send inquiry
              <ArrowRight size={16} />
            </Button>

            {submitted && (
              <p className="text-sm font-semibold text-emerald-700">
                Thank you! Your inquiry has been received. Our team will contact
                you shortly.
              </p>
            )}
          </form>

          <div className="image-reveal relative min-h-[380px] overflow-hidden rounded-xl">
            <img
              src={images.resort}
              alt="Charlson Resort Munnar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
