import { caseStudies } from "@/content/caseStudies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyBlock } from "@/components/ui/CaseStudyBlock";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 sm:py-28">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Case studies"
            title="How the work got done"
            description="Deeper narrative for flagship projects — context, approach, and results."
          />
        </ScrollReveal>

        {caseStudies.length === 0 ? (
          <ScrollReveal>
            <p className="rounded-2xl border border-dashed border-border px-6 py-10 text-center text-foreground-muted">
              Case studies coming soon.
            </p>
          </ScrollReveal>
        ) : (
          <div className="space-y-6">
            {caseStudies.map((study) => (
              <ScrollReveal key={study.projectId}>
                <CaseStudyBlock study={study} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
