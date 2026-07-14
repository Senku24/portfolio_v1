import { skillCategories } from "@/content/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillChip } from "@/components/ui/SkillChip";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Skills"
            title="Full-stack toolkit"
            description="Breadth that ships — frontend polish, backend solidity, and the ops that keep things online. No fake percentages."
          />
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 0.05}>
              <div className="glass-panel h-full rounded-3xl p-7">
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                  {cat.name}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <SkillChip key={skill} label={skill} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
