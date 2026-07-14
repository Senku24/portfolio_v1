import { writing } from "@/content/writing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowUpRight } from "lucide-react";

export function Writing() {
  return (
    <section id="writing" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Writing"
            title="Notes & thoughts"
            description="Technical notes, build logs, and short essays — when they exist."
          />
        </ScrollReveal>

        {writing.length === 0 ? (
          <ScrollReveal>
            <div className="rounded-2xl border border-dashed border-border px-6 py-12 text-center">
              <p className="text-foreground-muted">
                Writing coming soon. Add entries in{" "}
                <code className="text-accent">src/content/writing.ts</code>.
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {writing.map((entry, i) => (
              <ScrollReveal key={entry.title} delay={i * 0.05}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 transition hover:border-accent/30">
                  <p className="text-xs text-foreground-muted">{entry.date}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {entry.href ? (
                      <a
                        href={entry.href}
                        className="inline-flex items-center gap-1 hover:text-accent"
                        target={
                          entry.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          entry.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {entry.title}
                        <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                      </a>
                    ) : (
                      entry.title
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {entry.summary}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
