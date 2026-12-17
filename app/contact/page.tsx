import { PageBanner } from "@/components/ui/PageBanner";
import { Contact } from "@/components/home/Contact";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { images } from "@/components/home/data";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-charcoal">
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Have a question about rooms, group bookings, or Munnar travel? Our team is happy to help."
        image="/hero-banner/b3.jpg"
      />

      <Contact />

      <ContactFormSection />
    </main>
  );
}
