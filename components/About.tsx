import Image from "next/image";
import Section from "./ui/Section";
import { site } from "@/lib/site";

export default function About() {
  return (
    <Section id="sobre" className="border-t border-ink-line">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-4">Sobre Diego</p>
          <h2 className="font-serif text-3xl font-light leading-tight text-bone sm:text-4xl lg:text-5xl">
            Explico como se piensa y como se construye un espacio.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-bone-soft sm:text-lg">
            <p>
              Soy Diego de Leon, la persona detras de{" "}
              <span className="text-bone">juve3dstudio</span>. Divulgo arquitectura y
              construccion con un objetivo claro: que cualquiera entienda las decisiones
              que hay detras de un buen proyecto, sin tecnicismos vacios.
            </p>
            <p>
              Entre planos, obra y 3D, comparto el proceso real de disenar y construir.
              De ahi nacio <span className="text-bone">El Arqui</span>, la serie con la
              que enseno a proyectar, elegir materiales y evitar los errores mas
              comunes.
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink-line pt-10">
            {site.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl text-terracotta-soft sm:text-4xl">
                  {stat.value}
                </dd>
                <p className="mt-2 text-xs uppercase tracking-widest text-bone-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-ink-line">
            <Image
              src="/portrait.svg"
              alt="Retrato de Diego de Leon, juve3dstudio"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
