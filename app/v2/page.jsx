import V2Atmosphere from "@/components/v2/V2Atmosphere";
import V2Builder from "@/components/v2/V2Builder";
import V2Cities from "@/components/v2/V2Cities";
import V2Footer from "@/components/v2/V2Footer";
import V2Hero from "@/components/v2/V2Hero";
import V2Nav from "@/components/v2/V2Nav";
import V2Reserve from "@/components/v2/V2Reserve";
import V2Services from "@/components/v2/V2Services";

// Design version 2: the TADKA-style reference, adapted to Golden India's eight restaurants.
export default function V2Page() {
  return (
    <>
      <V2Nav />
      <main>
        <V2Hero />
        <V2Atmosphere />
        <V2Cities />
        <V2Services />
        <V2Builder />
        <V2Reserve />
      </main>
      <V2Footer />
    </>
  );
}
