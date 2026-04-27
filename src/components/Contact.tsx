import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contato" className="py-24 md:py-32 px-6 bg-surface/40">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-accent mb-4">
            Contato
          </p>
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            Vamos criar juntos
          </h2>
          <p className="text-muted-foreground">
            Encomendas, parcerias ou apenas para trocar ideias.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Nome
              </label>
              <input
                required
                type="text"
                className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 transition-smooth"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Email
              </label>
              <input
                required
                type="email"
                className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 transition-smooth"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
              Mensagem
            </label>
            <textarea
              required
              rows={5}
              className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 resize-none transition-smooth"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
            <button
              type="submit"
              className="px-10 py-3 bg-foreground text-primary-foreground text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-smooth"
            >
              {sent ? "Mensagem enviada ✓" : "Enviar mensagem"}
            </button>
            <p className="text-sm text-muted-foreground">
              Ou entre em contato pelas redes sociais
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
