import type { ContactChannel } from "@/types/content";
import { Code2, FileText, Link2, Mail } from "lucide-react";
import { Button } from "./Button";

const icons = {
  email: Mail,
  linkedin: Link2,
  github: Code2,
  resume: FileText,
  calendar: Mail,
} as const;

interface ContactBlockProps {
  channels: ContactChannel[];
  invite: string;
}

export function ContactBlock({ channels, invite }: ContactBlockProps) {
  return (
    <div className="glass-panel shine-sweep rounded-[2rem] p-8 sm:p-12 hover:!translate-y-0">
      <p className="max-w-2xl text-xl leading-relaxed text-foreground-muted sm:text-2xl">
        {invite}
      </p>
      <div className="mt-9 flex flex-wrap gap-3.5">
        {channels.map((channel, i) => {
          const Icon = icons[channel.type] ?? Mail;
          return (
            <Button
              key={channel.label}
              href={channel.href}
              variant={i === 0 ? "primary" : "secondary"}
              external={
                channel.href.startsWith("http") ||
                channel.href.startsWith("mailto:")
              }
            >
              <span className="relative z-[1] inline-flex items-center gap-2">
                <Icon className="h-5 w-5" aria-hidden />
                {channel.label}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
