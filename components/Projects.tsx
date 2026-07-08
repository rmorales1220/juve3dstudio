import Section from "./ui/Section";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/site";

export default function Projects() {
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos"
      title="Una seleccion de espacios y obras."
      intro="Residencial, reforma y construccion documentada. Cada proyecto es una excusa para explicar como se resuelve un problema real."
      className="border-t border-ink-line"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
