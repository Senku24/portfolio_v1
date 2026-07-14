import { trustStats } from "@/content/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TrustStrip() {
  return (
    <section
      aria-label="Highlights"
      className="relative border-y border-border bg-background-elevated/50 backdrop-blur-md"
    >
      <div className="section-shell py-10 sm:py-12">
        <ScrollReveal>
          <ul className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
            {trustStats.map((stat) => (
              <li key={stat.label} className="text-center md:text-left">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                  {stat.label}
                </p>
                <p className="mt-2.5 text-xl font-semibold text-foreground sm:text-2xl">
                  {stat.value}
                </p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
