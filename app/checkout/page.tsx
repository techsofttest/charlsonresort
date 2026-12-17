import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <div className="mx-auto max-w-[1450px] px-6 pt-16 sm:px-10 lg:px-16">
        <h1
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-4xl font-medium tracking-tight text-charcoal sm:text-5xl"
        >
          Complete Your Booking
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-muted">
            Loading booking details...
          </div>
        }
      >
        <CheckoutClient />
      </Suspense>
    </main>
  );
}
