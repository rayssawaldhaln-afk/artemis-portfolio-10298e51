import { useState } from "react";
import { Mail, Instagram, Palette } from "lucide-react";

const WEB3FORMS_ACCESS_KEY = "85d740c8-75be-49ef-acfc-77ca770d2645";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setStatus("sending");

    const formData = new FormData(form);

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "Nova mensagem do Portfólio Ártemis");
    formData.append("from_name", "Portfólio Ártemis");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus("sent");
        form.reset();

        setTimeout(() => {
          setStatus("idle");
        }, 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contato"
      className="bg-surface/40 px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-2">

        {/* Coluna esquerda */}

        <div>

          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-accent">
            Contato
          </p>

          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Vamos criar algo incrível juntos.
          </h2>

          <p className="mt-8 max-w-md leading-8 text-muted-foreground">
            Estou disponível para encomendas, projetos autorais,
            concept art, ilustrações editoriais e colaborações
            criativas.
          </p>

          <div className="mt-12 space-y-6">

            <a
              href="mailto:rayssawaldhaln@gmail.com"
              className="flex items-center gap-4 transition hover:text-accent"
            >
              <Mail size={22} />

              <span>
                rayssawaldhaln@gmail.com
              </span>

            </a>

            <a
              href="https://instagram.com/ar.temys"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 transition hover:text-accent"
            >
              <Instagram size={22} />

              <span>
                Instagram
              </span>

            </a>

            <a
              href="https://www.artstation.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 transition hover:text-accent"
            >
              <Palette size={22} />

              <span>
                Portfólio
              </span>

            </a>

          </div>

        </div>

        {/* Formulário */}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>

            <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-muted-foreground">

              Nome

            </label>

            <input
              required
              name="name"
              type="text"
              maxLength={100}
              className="
                w-full
                border-b
                border-border
                bg-transparent
                py-4
                outline-none
                transition
                focus:border-accent
              "
            />

          </div>

          <div>

            <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-muted-foreground">

              Email

            </label>

            <input
              required
              name="email"
              type="email"
              maxLength={255}
              className="
                w-full
                border-b
                border-border
                bg-transparent
                py-4
                outline-none
                transition
                focus:border-accent
              "
            />

          </div>

          <div>

            <label className="mb-2 block text-xs uppercase tracking-[0.3em] text-muted-foreground">

              Mensagem

            </label>

            <textarea
              required
              name="message"
              rows={6}
              maxLength={2000}
              className="
                w-full
                resize-none
                border-b
                border-border
                bg-transparent
                py-4
                outline-none
                transition
                focus:border-accent
              "
            />

          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="
              rounded-full
              bg-accent
              px-10
              py-4
              text-sm
              uppercase
              tracking-[0.2em]
              text-white
              transition
              hover:scale-[1.03]
              hover:shadow-elevated
              disabled:opacity-60
            "
          >
            {status === "idle" && "Enviar mensagem"}
            {status === "sending" && "Enviando..."}
            {status === "sent" && "Mensagem enviada ✓"}
            {status === "error" && "Erro ao enviar"}
          </button>

        </form>

      </div>
    </section>
  );
}