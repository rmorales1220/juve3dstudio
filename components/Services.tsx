import Section from "./ui/Section";
import { services } from "@/lib/site";
import { ArrowIcon } from "./icons";

export default function Services() {
  return (
    <Section
      id="servicios"
      eyebrow="Servicios y colaboraciones"
      title="Como podemos trabajar juntos."
      intro="Desde una asesoria puntual hasta el proyecto completo o una colaboracion de marca con alcance real."
      className="border-t border-ink-line"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="flex flex-col rounded-sm border border-ink-line bg-ink-card p-8 transition-colors duration-500 hover:border-terracotta/50"
          >
            <span className="font-serif text-sm text-terracotta-soft">
              0{i + 1}
            </span>
            <h3 className="mt-4 font-serif text-2xl text-bone">{service.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-bone-muted">
              {service.description}
            </p>
            <ul className="mt-6 space-y-3 border-t border-ink-line pt-6">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-bone-soft"
                >
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-terracotta" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-bone transition-colors hover:text-terracotta-soft"
            >
              {service.cta}
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}
