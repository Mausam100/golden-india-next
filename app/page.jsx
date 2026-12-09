import Footer from "@/components/Footer";
import HeroShowcase from "@/components/HeroShowcase";
import LegacySection from "@/components/LegacySection";
import Navbar from "@/components/Navbar";
import OccasionsSection from "@/components/OccasionsSection";
import OpenKitchenSection from "@/components/OpenKitchenSection";
import ReservationSection, { CellarSection } from "@/components/ReservationSection";
import RestaurantsSection from "@/components/RestaurantsSection";
import ServicesSection from "@/components/ServicesSection";
import SmoothScroll from "@/components/SmoothScroll";
import TableBuilder from "@/components/TableBuilder";

// Home page: brand first, then places and services, with the menu as one chapter.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroShowcase />
        <LegacySection />
        <RestaurantsSection />
        <ServicesSection />
        <OpenKitchenSection />
        <TableBuilder featured />
        <OccasionsSection />
        <CellarSection />
        <ReservationSection />
      </main>
      <Footer />
      <SmoothScroll />
    </>
  );
}
