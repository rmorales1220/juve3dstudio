import Section from "./ui/Section";
import { contentSeries } from "@/lib/site";
import { ArrowUpRightIcon } from "./icons";

export default function Content() {
  return (
    <Section
      id="contenido"
      eyebrow="Contenido"
      title="El Arqui y divulgacion."
      intro="El contenido que ha construido una comunidad de 3.2M. Formatos directos para aprender arquitectura y construccion sin rodeos."
      className="border-t border-ink-line"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {contentSeries.map((series) => (
          <a
            key={series.title}
            href={series.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-sm border border-ink-line bg-ink-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-terracotta/50"
          >
            <div>
              <span className="eyebrow">{series.tag}</span>
              <h3 className="mt-4 font-serif text-2xl text-bone">{series.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-bone-muted">
                {series.description}
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm text-terracotta-soft">
              {series.cta}
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
