import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { FloatingContact } from "@/components/global/FloatingContact";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Rooms } from "@/components/home/Rooms";
import { Experience } from "@/components/home/Experience";
import { Facilities } from "@/components/home/Facilities";
import { Attractions } from "@/components/home/Attractions";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Rooms />
        <Experience />
        <Facilities />
        <Attractions />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
