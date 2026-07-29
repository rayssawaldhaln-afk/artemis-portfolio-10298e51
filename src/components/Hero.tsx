export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-hero"
    >
      {/* Luz de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-accent/20 blur-[150px]" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center">

        <p className="fade-in mb-8 text-xs uppercase tracking-[0.45em] text-accent">
          Ilustradora • Artista Visual
        </p>

        <h1 className="fade-in-up delay-100 font-display text-6xl leading-none sm:text-7xl md:text-8xl lg:text-9xl">
          Ártemis
        </h1>

        <p className="fade-in-up delay-200 mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 md:text-xl">
          Ilustrações, concept art, pintura digital e experimentações visuais
          que exploram atmosfera, narrativa e emoção.
        </p>

        <p className="fade-in-up delay-300 mt-6 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
          Bem-vindo ao meu espaço criativo. Aqui você encontra uma seleção de
          projetos desenvolvidos ao longo da minha trajetória artística.
        </p>

        {/* Botões */}
        <div className="fade-in-up delay-500 mt-12 flex w-full max-w-md flex-col gap-4 sm:flex-row sm:justify-center">

          <a
            href="#galeria"
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              bg-accent
              px-8
              py-4
              text-sm
              font-medium
              uppercase
              tracking-[0.2em]
              text-white
              transition-all
              hover:scale-[1.03]
              hover:shadow-elevated
            "
          >
            Explorar Galeria
          </a>

          <a
            href="#contato"
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              border
              border-border
              px-8
              py-4
              text-sm
              uppercase
              tracking-[0.2em]
              transition-all
              hover:border-accent
              hover:text-accent
            "
          >
            Contato
          </a>

        </div>

      </div>

      {/* Indicador */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
        SCROLL
      </div>
    </section>
  );
}