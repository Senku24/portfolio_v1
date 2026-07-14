import { experience } from "@/content/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillChip } from "@/components/ui/SkillChip";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Experience"
            title="Work that compounds"
            description="Roles, internships, and freelance work — replace the placeholder with your real story."
          />
        </ScrollReveal>

        <div className="space-y-5">
          {experience.map((job) => (
            <ScrollReveal key={`${job.org}-${job.role}`}>
              <article className="glass-panel shine-sweep rounded-3xl p-7 sm:p-9">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {job.role}
                    </h3>
                    <p className="mt-1.5 text-lg text-foreground-muted">
                      {job.org}
                    </p>
                  </div>
                  <p className="text-base text-foreground-muted sm:text-right">
                    {job.dates}
                  </p>
                </div>
                <ul className="mt-6 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-foreground-muted sm:text-lg">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {job.outcome ? (
                  <p className="mt-5 text-base text-foreground sm:text-lg">
                    <span className="font-medium text-accent">Outcome: </span>
                    {job.outcome}
                  </p>
                ) : null}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {job.stack.map((s) => (
                    <SkillChip key={s} label={s} />
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
