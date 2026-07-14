import { navItems, siteConfig } from "@/content/site";
import { socialLinks } from "@/content/social";
import { Code2, Link2, Mail } from "lucide-react";

const iconMap = {
  github: Code2,
  linkedin: Link2,
  mail: Mail,
  twitter: Mail,
  globe: Mail,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-background-elevated/80 backdrop-blur-md">
      <div className="section-shell py-14">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xl font-semibold text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-xs text-base text-foreground-muted">
              {siteConfig.footerLine}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground-muted">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-base text-foreground-muted transition hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground-muted">
              Connect
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon] ?? Mail;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="liquid-glass liquid-glass-icon flex h-12 w-12 items-center justify-center rounded-full text-foreground-muted"
                    aria-label={link.label}
                  >
                    <Icon className="relative z-[1] h-5 w-5" />
                  </a>
                );
              })}
            </div>
            <a
              href="/resume.pdf"
              className="mt-5 inline-block text-base text-foreground-muted transition hover:text-accent"
            >
              Resume
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-7 text-base text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm italic opacity-80">
            Built with care, not clutter.
          </p>
        </div>
      </div>
    </footer>
  );
}
