import { timeline } from "@/content/timeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Timeline() {
  return (
    <section id="timeline" className="relative border-t border-border py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Journey"
            title="A continuous story"
            description="Education, milestones, and turning points — the path so far."
          />
        </ScrollReveal>

        <ScrollReveal>
          <ol className="max-w-2xl">
            {timeline.map((event, i) => (
              <TimelineItem
                key={`${event.year}-${event.title}`}
                event={event}
                isLast={i === timeline.length - 1}
              />
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}
