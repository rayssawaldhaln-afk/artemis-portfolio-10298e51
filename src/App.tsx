import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Portfolio } from "@/components/Portfolio";
import { Social } from "@/components/Social";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery/Gallery";

export default function App() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Portfolio />
        <Social />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
