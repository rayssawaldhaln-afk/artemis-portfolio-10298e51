import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Social } from "@/components/Social";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero */}
        <Hero />

        {/* Galeria - seção principal */}
        <Gallery />

        {/* Sobre */}
        <About />

        {/* Redes */}
        <Social />

        {/* Contato */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}