import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

import logo from "@/assets/logo.png";

export default function Header() {
  return (
    <header>
      <img src={logo} alt="Logo" />
    </header>
  );
}

const works = [
  { src: work1, title: "Perspectiva", category: "Fotografia" },
  { src: work2, title: "Natureza Crua", category: "Pintura em Tela" },
  { src: work3, title: "Santidade", category: "Fotografia" },
  { src: work4, title: "Ruídos da Cidade", category: "Arte Digital" },
  { src: work5, title: "Rabiscos da Madrugada", category: "Desenho" },
  { src: work6, title: "Visceral", category: "Ilustração" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 bg-surface/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-accent mb-4">
              Portfólio
            </p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Obras selecionadas
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Uma curadoria de trabalhos entre desenho, fotografia e edição
            criativa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {works.map((w, i) => (
            <figure
              key={i}
              className="group relative overflow-hidden rounded-sm bg-surface shadow-soft cursor-pointer"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110 group-hover:opacity-80"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background via-background/70 to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-smooth">
                <p className="text-xs tracking-widest uppercase text-accent mb-1">
                  {w.category}
                </p>
                <p className="font-display text-2xl">{w.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
