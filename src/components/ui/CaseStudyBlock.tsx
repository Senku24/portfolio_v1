import type { CaseStudy } from "@/types/content";

interface CaseStudyBlockProps {
  study: CaseStudy;
}

const fields: {
  key: Exclude<keyof CaseStudy, "projectId" | "title">;
  label: string;
}[] = [
  { key: "context", label: "Context" },
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Approach" },
  { key: "architecture", label: "Architecture" },
  { key: "results", label: "Results" },
  { key: "lessons", label: "Lessons learned" },
];

export function CaseStudyBlock({ study }: CaseStudyBlockProps) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight text-foreground">
        {study.title}
      </h3>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {fields.map(({ key, label }) => (
          <div key={key} className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {label}
            </h4>
            <p className="text-sm leading-relaxed text-foreground-muted">
              {study[key]}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
