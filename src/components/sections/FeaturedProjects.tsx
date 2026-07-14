import { featuredProjects, otherProjects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative border-t border-border py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="Featured builds first. Append more objects in content/projects.ts — this grid grows with you."
          />
        </ScrollReveal>

        <div className="grid gap-6">
          {featuredProjects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.06}>
              <ProjectCard project={project} featured />
            </ScrollReveal>
          ))}
        </div>

        {otherProjects.length > 0 ? (
          <>
            <h3 className="mb-5 mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-foreground-muted">
              More projects
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {otherProjects.map((project, i) => (
                <ScrollReveal key={project.id} delay={i * 0.06}>
                  <ProjectCard project={project} />
                </ScrollReveal>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
