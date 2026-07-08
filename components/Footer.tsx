import Container from "./ui/Container";
import { navItems, site } from "@/lib/site";
import { InstagramIcon, MailIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl tracking-tight text-bone"
            >
              juve<span className="text-terracotta">3d</span>studio
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-muted">
              Diego de Leon. Construccion y arquitectura, sin rodeos. Divulgacion,
              asesoria y proyecto para una comunidad de 3.2M.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Navegacion</p>
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-bone-soft transition-colors hover:text-terracotta-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-4">Redes</p>
            <div className="flex flex-col gap-3">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm text-bone-soft transition-colors hover:text-terracotta-soft"
              >
                <InstagramIcon className="h-4 w-4" /> {site.instagram.handle}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-3 text-sm text-bone-soft transition-colors hover:text-terracotta-soft"
              >
                <MailIcon className="h-4 w-4" /> {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-line pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-bone-muted">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-bone-muted">
            Disenado con minimalismo arquitectonico.
          </p>
        </div>
      </Container>
    </footer>
  );
}
