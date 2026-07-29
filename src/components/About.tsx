export function About() {
  return (
    <section
      id="sobre"
      className="py-24 md:py-32 px-6"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

        {/* Texto */}

        <div>

          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-accent">
            Sobre
          </p>

          <h2 className="font-display text-4xl leading-tight md:text-6xl">
            A arte como forma de expressão.
          </h2>

          <p className="mt-8 text-base leading-8 text-muted-foreground">
            Sou uma artista visual apaixonada por criar imagens que unem
            narrativa, atmosfera e emoção. Meu trabalho percorre diferentes
            linguagens, desde a ilustração digital até estudos tradicionais,
            sempre buscando transmitir personalidade e sensibilidade em cada
            composição.
          </p>

          <p className="mt-6 text-base leading-8 text-muted-foreground">
            Cada projeto representa uma oportunidade de explorar novas ideias,
            experimentar técnicas e construir universos visuais capazes de
            conectar pessoas através da arte.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h3 className="font-display text-3xl mb-3">
              Ilustração
            </h3>

            <p className="text-muted-foreground leading-7">
              Desenvolvimento de personagens, concept art, fanarts e
              ilustrações autorais.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h3 className="font-display text-3xl mb-3">
              Pintura Digital
            </h3>

            <p className="text-muted-foreground leading-7">
              Estudos de luz, cor, composição e narrativa visual voltados para
              projetos criativos.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h3 className="font-display text-3xl mb-3">
              Processo Criativo
            </h3>

            <p className="text-muted-foreground leading-7">
              Do esboço inicial à arte final, valorizando cada etapa da criação
              artística.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <h3 className="font-display text-3xl mb-3">
              Comissões
            </h3>

            <p className="text-muted-foreground leading-7">
              Disponível para projetos autorais, ilustrações personalizadas e
              colaborações criativas.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}