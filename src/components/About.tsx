import portrait from "@/assets/artist-portrait.jpg";

export function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm shadow-elevated">
          <img
            src={portrait}
            alt="Retrato de Ártemis — Rayssa Rodrigues Teixeira"
            loading="lazy"
            width={896}
            height={1152}
            className="w-full h-full object-cover transition-smooth hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
        </div>

        <div>
          <p className="text-xs tracking-[0.4em] uppercase text-accent mb-6">
            Sobre
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">
            Por trás de cada traço, uma identidade.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            <span className="text-foreground">Ártemis</span> é o nome artístico
            de Rayssa Rodrigues Teixeira, artista visual que transita entre o
            desenho, a fotografia e a edição criativa.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Seu trabalho possui uma estética autêntica e experimental,
            explorando contrastes e formas marcantes. Com traços expressivos e
            foco em detalhes como olhos e personagens, sua arte mantém uma
            identidade forte, alternativa e autoral.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { n: "Desenho", l: "& Ilustração" },
              { n: "Fotografia", l: "Autoral" },
              { n: "Edição", l: "Criativa" },
            ].map((s) => (
              <div key={s.n}>
                <p className="font-display text-lg">{s.n}</p>
                <p className="text-xs text-muted-foreground tracking-wider">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
