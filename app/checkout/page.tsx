import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-cream pt-14 text-charcoal sm:pt-16">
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
