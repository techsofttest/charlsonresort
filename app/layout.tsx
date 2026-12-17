
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { FloatingContact } from "@/components/global/FloatingContact";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Charlson Resort | A Mountain Escape in Munnar",
  description:
    "Discover a peaceful mountain escape at Charlson Resort, Munnar. Explore beautiful stays, mountain views, dining and unforgettable experiences.",
  keywords: [
    "Charlson Resort",
    "Munnar resort",
    "Munnar hotels",
    "Kerala luxury resort",
    "Munnar accommodation",
  ],
  openGraph: {
    title: "Charlson Resort | A Mountain Escape in Munnar",
    description:
      "Find your place in the mountains. Discover Charlson Resort, Munnar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Forum&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Header />
        <div className="h-[120px] bg-[#003580]" aria-hidden="true" />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
