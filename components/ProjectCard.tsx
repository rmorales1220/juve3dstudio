import Image from "next/image";
import { Project } from "@/lib/site";
import { ArrowUpRightIcon } from "./icons";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-ink-line bg-ink-card transition-colors duration-500 hover:border-terracotta/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-60" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-widest text-bone-soft backdrop-blur-sm">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl text-bone">{project.title}</h3>
          <ArrowUpRightIcon className="h-5 w-5 flex-none text-bone-muted transition-colors group-hover:text-terracotta-soft" />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-bone-muted">
          {project.description}
        </p>
      </div>
    </article>
  );
}
