import { contactChannels } from "@/content/social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactBlock } from "@/components/ui/ContactBlock";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-accent/5 to-transparent"
        aria-hidden
      />
      <div className="section-shell relative">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something solid"
            description="Open to roles, collaborations, and interesting problems. Reach out — I read every message."
          />
        </ScrollReveal>
        <ScrollReveal>
          <ContactBlock
            channels={contactChannels}
            invite="Whether you're hiring, founding, or exploring a freelance idea — say hello. Prefer email for the first note."
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
