import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { OrderProvider } from "@/components/OrderPicker";
import { FindUs } from "@/sections/FindUs";
import { SloganBand } from "@/components/SloganBand";
import { Franchise, Hero, Journey, Manifesto, Signatures, Social, TruckHire, WordMarquee } from "@/sections/home";

export default function Home() {
  return (
    <OrderProvider>
      <Header />
      <Motion>
        <main>
          <Hero />
          <WordMarquee />
          <Manifesto />
          <SloganBand />
          <Signatures />
          <Journey />
          <FindUs />
          <SloganBand reverse />
          <TruckHire />
          <Franchise />
          <Social />
        </main>
        <Footer />
      </Motion>
    </OrderProvider>
  );
}
