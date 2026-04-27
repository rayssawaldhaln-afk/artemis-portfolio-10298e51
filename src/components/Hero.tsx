export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-hero overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="fade-in text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8">
          Portfólio Visual
        </p>
        <h1 className="fade-in-up delay-100 font-display text-7xl md:text-9xl leading-none mb-6">
          Ártemis
        </h1>
        <p className="fade-in-up delay-200 text-lg md:text-xl text-foreground/80 mb-4">
          Arte visual, ilustração e fotografia
        </p>
        <p className="fade-in-up delay-300 text-sm md:text-base text-muted-foreground max-w-xl mx-auto mb-12">
          Uma jornada autêntica entre traços expressivos, contrastes marcantes
          e olhares que contam histórias.
        </p>
        <a
          href="#portfolio"
          className="fade-in-up delay-500 inline-flex items-center gap-3 px-8 py-3 border border-foreground/30 text-sm tracking-widest uppercase hover:bg-foreground hover:text-primary-foreground transition-smooth"
        >
          Ver portfólio
          <span aria-hidden>→</span>
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground text-xs tracking-widest fade-in delay-500">
        SCROLL
      </div>
    </section>
  );
}
