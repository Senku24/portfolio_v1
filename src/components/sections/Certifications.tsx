import { certifications } from "@/content/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificationCard } from "@/components/ui/CertificationCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications"
            description="One placeholder for now — swap in your real credential when ready."
          />
        </ScrollReveal>

        <div className="max-w-xl">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.id} delay={i * 0.05}>
              <CertificationCard cert={cert} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
