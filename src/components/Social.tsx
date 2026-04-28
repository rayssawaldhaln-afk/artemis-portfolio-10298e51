import { Instagram, MessageCircle, Linkedin, Behance, ArrowUpRight } from "lucide-react";

const socials = [
  {
    name: "Instagram",
    handle: "@ar.temys",
    href: "https://www.instagram.com/ar.temys?igsh=MjF3aDliOTFydDIw",
    Icon: Instagram,
  },
  {
    name: "WhatsApp",
    handle: "Fale comigo",
    href: "https://wa.me/13996582307",
    Icon: MessageCircle,
  },
  {
    name: "LinkedIn",
    handle: "Rayssa Rodrigues Teixeira",
    href: "https://www.linkedin.com/in/rayssa-rodrigues-teixeira-a0b857274?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    Icon: Linkedin,
  },
  {
    name: "Behance",
    handle: "Rayssa Rodrigues Teixeira",
    href: "https://www.behance.net/rayssawaldhelm",
    Icon: Behance,
  },
];

export function Social() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.4em] uppercase text-accent mb-4 text-center">
          Redes
        </p>
        <h2 className="font-display text-3xl md:text-5xl text-center mb-12">
          Vamos nos conectar
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          {socials.map(({ name, handle, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border border-border rounded-sm hover:border-accent hover:bg-surface transition-smooth flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <Icon size={24} className="text-foreground" />
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-smooth"
                />
              </div>
              <div>
                <p className="font-display text-xl">{name}</p>
                <p className="text-sm text-muted-foreground">{handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
