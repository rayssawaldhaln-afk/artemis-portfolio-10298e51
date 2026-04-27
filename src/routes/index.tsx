import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Portfolio } from "@/components/Portfolio";
import { Social } from "@/components/Social";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ártemis — Arte visual, ilustração e fotografia" },
      {
        name: "description",
        content:
          "Portfólio de Ártemis (Rayssa Rodrigues Teixeira), artista visual entre o desenho, a fotografia e a edição criativa.",
      },
      { property: "og:title", content: "Ártemis — Portfólio Visual" },
      {
        property: "og:description",
        content:
          "Desenho, ilustração, fotografia e edição criativa por Ártemis.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Social />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
