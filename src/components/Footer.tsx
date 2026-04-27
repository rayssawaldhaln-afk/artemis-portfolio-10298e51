import { Instagram, MessageCircle, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl">Ártemis</p>
          <p className="text-xs text-muted-foreground mt-1">
            Rayssa Rodrigues Teixeira
          </p>
        </div>

        <div className="flex items-center gap-5 text-muted-foreground">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-foreground transition-smooth">
            <Instagram size={18} />
          </a>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-foreground transition-smooth">
            <MessageCircle size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-foreground transition-smooth">
            <Linkedin size={18} />
          </a>
        </div>

        <p className="text-xs text-muted-foreground tracking-wider">
          © {new Date().getFullYear()} Ártemis · Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
