import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import TableBuilder from "@/components/TableBuilder";

export const metadata = { title: "Menu · Golden India" };

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        <TableBuilder />
      </main>
      <Footer />
      <SmoothScroll />
    </>
  );
}
