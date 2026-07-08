import Container from "./ui/Container";
import Button from "./ui/Button";
import { ArrowIcon, InstagramIcon } from "./icons";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-atmosphere relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Vertical guide lines — architectural detail */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="mx-auto grid h-full max-w-editorial grid-cols-4 px-6">
          <div className="border-l border-bone" />
          <div className="border-l border-bone" />
          <div className="border-l border-bone" />
          <div className="border-l border-r border-bone" />
        </div>
      </div>

      <Container className="relative z-10 py-32">
        <div className="max-w-4xl animate-fade-up">
          <p className="eyebrow mb-6">Diego de Leon · {site.instagram.handle}</p>
          <h1 className="font-serif text-5xl font-light leading-[1.05] text-bone sm:text-7xl lg:text-8xl">
            Construccion y
            <br />
            arquitectura,
            <br />
            <span className="italic text-terracotta-soft">sin rodeos.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone-soft">
            Creador de contenido de arquitectura y construccion. Divulgo, diseno y
            acompano proyectos reales para una comunidad de 3.2 millones de personas.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#contacto" variant="solid">
              Trabajemos juntos <ArrowIcon className="h-4 w-4" />
            </Button>
            <Button href={site.instagram.url} variant="outline" external>
              <InstagramIcon className="h-4 w-4" /> Sigueme en Instagram
            </Button>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <a
          href="#sobre"
          className="flex flex-col items-center gap-2 text-bone-muted transition-colors hover:text-terracotta-soft"
          aria-label="Bajar"
        >
          <span className="text-[10px] uppercase tracking-widest2">Descubre</span>
          <span className="h-10 w-px bg-gradient-to-b from-terracotta to-transparent" />
        </a>
      </div>
    </section>
  );
}
