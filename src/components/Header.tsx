import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#galeria", label: "Galeria" },
  { href: "#sobre", label: "Sobre" },
  { href: "#social", label: "Social" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-smooth ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-8">

        {/* Logo */}

        <a
          href="#inicio"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Ártemis"
            className="h-14 w-14 object-contain md:h-16 md:w-16"
          />

          <span className="font-display text-2xl tracking-wide">
            Ártemis
          </span>
        </a>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 lg:flex">

          {links.map((link) => (

            <a
              key={link.href}
              href={link.href}
              className="
                relative
                text-sm
                uppercase
                tracking-[0.18em]
                text-muted-foreground
                transition-smooth
                hover:text-foreground

                after:absolute
                after:left-0
                after:-bottom-1
                after:h-px
                after:w-0
                after:bg-accent

                after:transition-all

                hover:after:w-full
              "
            >
              {link.label}
            </a>

          ))}

        </nav>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
          aria-label="Abrir Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Menu Mobile */}

      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-300

          ${
            open
              ? "max-h-96 border-t border-border bg-background/95"
              : "max-h-0"
          }
        `}
      >
        <nav className="flex flex-col gap-6 px-6 py-6">

          {links.map((link) => (

            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="
                text-sm
                uppercase
                tracking-[0.18em]
                text-muted-foreground
                transition-smooth
                hover:text-foreground
              "
            >
              {link.label}
            </a>

          ))}

        </nav>
      </div>
    </header>
  );
}