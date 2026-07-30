import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

import { Hero } from "@/components/home/Hero";
import { NewsSection } from "@/components/home/NewsSection";
import { VolunteerSection } from "@/components/home/VolunteerSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GallerySection } from "@/components/home/GallerySection";


export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50">
        <Hero />
        <NewsSection />
        <VolunteerSection />
        <EventsSection />
        <GallerySection />
      </main>

      <Footer />
    </>
  );
}