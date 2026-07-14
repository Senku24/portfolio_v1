import type { TimelineEvent } from "@/types/content";

interface TimelineItemProps {
  event: TimelineEvent;
  isLast?: boolean;
}

export function TimelineItem({ event, isLast }: TimelineItemProps) {
  return (
    <li className="relative flex gap-7 pb-12 last:pb-0">
      {!isLast ? (
        <span
          className="absolute left-[9px] top-4 h-full w-px bg-gradient-to-b from-accent/50 via-border to-transparent"
          aria-hidden
        />
      ) : null}
      <span
        className="relative mt-2 h-4 w-4 shrink-0 rounded-full border-2 border-accent bg-background shadow-[0_0_16px_var(--accent-glow)]"
        aria-hidden
      />
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          {event.year}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold text-foreground sm:text-2xl">
          {event.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-foreground-muted sm:text-lg">
          {event.description}
        </p>
      </div>
    </li>
  );
}
