"use client";

import { navItems } from "@/content/site";
import { profile } from "@/content/profile";
import { socialLinks } from "@/content/social";
import { cn } from "@/lib/utils";
import { Code2, Link2, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const reduce = useReducedMotion();

  const github = socialLinks.find((s) => s.icon === "github");
  const linkedin = socialLinks.find((s) => s.icon === "linkedin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((n) => n.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "nav-glass" : "bg-transparent",
      )}
    >
      <div className="section-shell flex h-[4.25rem] items-center justify-between gap-3 sm:h-[4.75rem]">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-foreground"
        >
          <span className="liquid-glass liquid-glass-primary flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-accent transition group-hover:scale-105">
            <span className="relative z-[1]">{profile.monogram}</span>
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav
          className="hidden items-center gap-0.5 xl:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-[0.95rem] transition-all duration-300",
                active === item.href
                  ? "text-accent"
                  : "text-foreground-muted hover:text-foreground",
              )}
            >
              {active === item.href && !reduce ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent-soft shadow-[0_0_20px_var(--accent-glow)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : active === item.href ? (
                <span className="absolute inset-0 -z-10 rounded-full bg-accent-soft" />
              ) : null}
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {github ? (
            <Button
              href={github.href}
              variant="icon"
              className="!h-11 !w-11"
              aria-label="GitHub"
            >
              <Code2 className="relative z-[1] h-5 w-5" />
            </Button>
          ) : null}
          {linkedin ? (
            <Button
              href={linkedin.href}
              variant="icon"
              className="!h-11 !w-11"
              aria-label="LinkedIn"
            >
              <Link2 className="relative z-[1] h-5 w-5" />
            </Button>
          ) : null}
          <Button
            href="#contact"
            variant="primary"
            className="liquid-glass-sm hidden !py-2.5 lg:inline-flex"
          >
            <span className="relative z-[1]">Contact</span>
          </Button>
        </div>

        <button
          type="button"
          className="liquid-glass liquid-glass-icon flex h-11 w-11 items-center justify-center rounded-full text-foreground xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative z-[1]">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-background/90 backdrop-blur-2xl xl:hidden"
          >
            <nav
              className="section-shell flex flex-col gap-1 py-5"
              aria-label="Mobile"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-xl px-4 py-3.5 text-lg transition-colors",
                    active === item.href
                      ? "bg-accent-soft text-accent"
                      : "text-foreground-muted hover:text-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-wrap gap-3 border-t border-border pt-4">
                {github ? (
                  <Button
                    href={github.href}
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    <Code2 className="relative z-[1] h-5 w-5" />
                    <span className="relative z-[1]">GitHub</span>
                  </Button>
                ) : null}
                {linkedin ? (
                  <Button
                    href={linkedin.href}
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    <Link2 className="relative z-[1] h-5 w-5" />
                    <span className="relative z-[1]">LinkedIn</span>
                  </Button>
                ) : null}
                <Button href="#contact" onClick={() => setOpen(false)}>
                  <span className="relative z-[1]">Contact</span>
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
