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
      className="px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-20 text-center">

          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-accent">
            Galeria
          </p>

          <h2 className="font-display text-4xl md:text-6xl">
            Trabalhos Selecionados
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Uma coleção de ilustrações, pinturas e estudos desenvolvidos ao
            longo da minha trajetória artística.
          </p>

        </div>

        <div className="gallery-columns">

          {works.map((work) => (

            <figure
              key={work.title}
              className="gallery-card group"
            >

              <div className="overflow-hidden rounded-xl">

                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  className="w-full rounded-xl transition duration-500 group-hover:scale-[1.025]"
                />

              </div>

              <figcaption className="mt-5">

                <p className="text-[11px] uppercase tracking-[0.3em] text-accent">

                  {work.category}

                </p>

                <h3 className="mt-2 font-display text-2xl">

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