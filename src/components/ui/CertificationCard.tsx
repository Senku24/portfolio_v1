import type { Certification } from "@/types/content";
import { Award, ExternalLink } from "lucide-react";

interface CertificationCardProps {
  cert: Certification;
}

export function CertificationCard({ cert }: CertificationCardProps) {
  return (
    <article className="glass-panel shine-sweep flex items-start gap-5 rounded-3xl p-7">
      <div className="liquid-glass liquid-glass-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-accent">
        <Award className="relative z-[1] h-6 w-6" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
          {cert.name}
        </h3>
        <p className="mt-1.5 text-base text-foreground-muted sm:text-lg">
          {cert.issuer}
        </p>
        {cert.date ? (
          <p className="mt-1.5 text-sm uppercase tracking-wider text-foreground-muted/80">
            {cert.date}
          </p>
        ) : null}
        {cert.credentialUrl && cert.credentialUrl !== "#" ? (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-accent transition hover:gap-2.5"
          >
            View credential <ExternalLink className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
