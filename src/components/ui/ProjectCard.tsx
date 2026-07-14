import type { Project } from "@/types/content";
import { ArrowUpRight, Code2 } from "lucide-react";
import { SkillChip } from "./SkillChip";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`glass-panel shine-sweep group flex h-full flex-col rounded-3xl p-7 sm:p-9 ${
        featured ? "" : ""
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-foreground-muted sm:text-lg">
            {project.summary}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          {project.links.github && project.links.github !== "#" ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass liquid-glass-icon flex h-11 w-11 items-center justify-center rounded-full text-foreground-muted"
              aria-label={`${project.name} on GitHub`}
            >
              <Code2 className="relative z-[1] h-5 w-5" />
            </a>
          ) : null}
          {project.links.live && project.links.live !== "#" ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass liquid-glass-icon flex h-11 w-11 items-center justify-center rounded-full text-foreground-muted"
              aria-label={`${project.name} live demo`}
            >
              <ArrowUpRight className="relative z-[1] h-5 w-5" />
            </a>
          ) : null}
        </div>
      </div>

      <div className="space-y-3.5 text-base leading-relaxed text-foreground-muted">
        <p>
          <span className="font-medium text-foreground">Problem: </span>
          {project.problem}
        </p>
        <p>
          <span className="font-medium text-foreground">Solution: </span>
          {project.solution}
        </p>
        {project.impact ? (
          <p>
            <span className="font-medium text-foreground">Impact: </span>
            {project.impact}
          </p>
        ) : null}
      </div>

      {project.features.length > 0 ? (
        <ul className="mt-5 list-inside list-disc space-y-1.5 text-base text-foreground-muted">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
        {project.stack.map((s) => (
          <SkillChip key={s} label={s} />
        ))}
      </div>
    </article>
  );
}
