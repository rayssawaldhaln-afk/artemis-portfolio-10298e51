import { Instagram, MessageCircle, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-center md:text-left">
          <img src={logo} alt="Logotipo Ártemis" className="h-10 w-10 object-contain" />
          <div>
            <p className="font-display text-2xl leading-none">Ártemis</p>
            <p className="text-xs text-muted-foreground mt-1">
              Rayssa Rodrigues Teixeira
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-muted-foreground">
          <a href="https://www.instagram.com/ar.temys?igsh=MjF3aDliOTFydDIw" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-foreground transition-smooth">
            <Instagram size={18} />
          </a>
          <a href="https://wa.me/13996582307" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-foreground transition-smooth">
            <MessageCircle size={18} />
          </a>
          <a href="https://www.linkedin.com/in/rayssa-rodrigues-teixeira-a0b857274?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-foreground transition-smooth">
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
