import { useState } from "react";

// 👉 Cole aqui a sua Access Key gratuita do Web3Forms
// Pegue em: https://web3forms.com (cadastre com rayssawaldhaln@gmail.com)
const WEB3FORMS_ACCESS_KEY = "85d740c8-75be-49ef-acfc-77ca770d2645";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "Nova mensagem do site Ártemis");
    formData.append("from_name", "Portfólio Ártemis");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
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
          {/* Honeypot anti-spam */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Nome
              </label>
              <input
                required
                name="name"
                type="text"
                maxLength={100}
                className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 transition-smooth"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Email
              </label>
              <input
                required
                name="email"
                type="email"
                maxLength={255}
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
              name="message"
              rows={5}
              maxLength={2000}
              className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 resize-none transition-smooth"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="px-10 py-3 bg-foreground text-primary-foreground text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-smooth disabled:opacity-60"
            >
              {status === "sending" && "Enviando..."}
              {status === "sent" && "Mensagem enviada ✓"}
              {status === "error" && "Erro — tente novamente"}
              {status === "idle" && "Enviar mensagem"}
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
