import Footer from "@/components/Footer";
import HeroShowcase from "@/components/HeroShowcase";
import LegacySection from "@/components/LegacySection";
import Navbar from "@/components/Navbar";
import OccasionsSection from "@/components/OccasionsSection";
import OpenKitchenSection from "@/components/OpenKitchenSection";
import ReservationSection, { CellarSection } from "@/components/ReservationSection";
import RestaurantsSection from "@/components/RestaurantsSection";
import SmoothScroll from "@/components/SmoothScroll";
import TableBuilder from "@/components/TableBuilder";
import { TableProvider } from "@/components/TableContext";

export default function Home() {
  return (
    <TableProvider>
      <Navbar />
      <main>
        <HeroShowcase />
        <OpenKitchenSection />
        <TableBuilder />
        <LegacySection />
        <RestaurantsSection />
        <OccasionsSection />
        <CellarSection />
        <ReservationSection />
      </main>
      <Footer />
      <SmoothScroll />
    </TableProvider>
  );
}
