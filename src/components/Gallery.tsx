import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

const works = [
  {
    src: work1,
    title: "Perspectiva",
    category: "Fotografia",
  },
  {
    src: work2,
    title: "Natureza Crua",
    category: "Pintura em Tela",
  },
  {
    src: work3,
    title: "Santidade",
    category: "Fotografia",
  },
  {
    src: work4,
    title: "Ruídos da Cidade",
    category: "Arte Digital",
  },
  {
    src: work5,
    title: "Rabiscos da Madrugada",
    category: "Desenho",
  },
  {
    src: work6,
    title: "Visceral",
    category: "Ilustração",
  },
];

export function Gallery() {
  return (
    <section
      id="galeria"
      className="bg-surface/40 py-24 md:py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Cabeçalho */}

        <div className="mb-16 text-center">

          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
            Galeria
          </p>

          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Trabalhos Selecionados
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground">
            Uma seleção de ilustrações, pinturas, fotografias e estudos.
            Cada obra preserva sua composição original, valorizando detalhes
            e diferentes formatos.
          </p>

        </div>

        {/* Masonry */}

        <div className="gallery-columns">

          {works.map((work) => (

            <figure
              key={work.title}
              className="gallery-card group cursor-pointer"
            >

              <div className="overflow-hidden rounded-xl">

                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  className="
                    w-full
                    h-auto
                    rounded-xl
                    transition-transform
                    duration-500
                    group-hover:scale-[1.03]
                  "
                />

              </div>

              <figcaption className="pt-4">

                <p className="text-xs uppercase tracking-[0.25em] text-accent mb-2">
                  {work.category}
                </p>

                <h3 className="font-display text-2xl">
                  {work.title}
                </h3>

              </figcaption>

            </figure>

          ))}

        </div>

      </div>
    </section>
  );
}