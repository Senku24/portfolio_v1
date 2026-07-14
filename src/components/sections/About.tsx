import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function About() {
  const cards = [
    { title: "What I solve", body: profile.about.problems },
    { title: "What I value", body: profile.about.values },
    { title: "What I want", body: profile.about.seeking },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="About"
            title="Engineer first. Product-minded by habit."
            description={profile.about.bio}
          />
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.08}>
              <div className="glass-panel shine-sweep h-full rounded-3xl p-7">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                  {card.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-foreground-muted sm:text-lg">
                  {card.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-8">
          <p className="glass-panel rounded-2xl px-6 py-5 text-base text-foreground-muted hover:!translate-y-0">
            <span className="font-medium text-foreground">Education: </span>
            {profile.education.degree} · {profile.education.school} ·{" "}
            {profile.education.location}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
