import { cn } from "@/lib/utils";

interface SkillChipProps {
  label: string;
  className?: string;
}

export function SkillChip({ label, className }: SkillChipProps) {
  return (
    <span
      className={cn(
        "skill-chip inline-flex items-center rounded-full border border-border bg-white/[0.04] px-3.5 py-2 text-base text-foreground-muted shadow-sm",
        className,
      )}
    >
      {label}
    </span>
  );
}
