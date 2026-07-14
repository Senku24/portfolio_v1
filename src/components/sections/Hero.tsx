"use client";

import { profile } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, FileText } from "lucide-react";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="gradient-hero relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <div className="ambient-orb ambient-orb-a" aria-hidden />
      <div className="ambient-orb ambient-orb-b" aria-hidden />
      <div className="ambient-orb ambient-orb-c" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 grid-fade opacity-70"
        aria-hidden
      />

      <div className="section-shell relative z-10 grid items-center gap-14 py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-28">
        <div>
          <motion.p
            className="mb-5 text-base font-medium uppercase tracking-[0.22em] text-accent"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {profile.title}
          </motion.p>
          <motion.h1
            className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.05]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {profile.name}
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-xl leading-relaxed text-foreground-muted sm:text-2xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            {profile.tagline}
          </motion.p>
          <motion.p
            className="mt-5 max-w-lg text-lg leading-relaxed text-foreground-muted/95"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            {profile.description}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3.5"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <Button href="#projects">
              <span className="relative z-[1] inline-flex items-center gap-2">
                View projects
                <ArrowDownRight className="h-5 w-5" />
              </span>
            </Button>
            <Button href="#contact" variant="secondary">
              <span className="relative z-[1]">Contact me</span>
            </Button>
            <Button href="/resume.pdf" variant="ghost" external={false}>
              <span className="relative z-[1] inline-flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Resume
              </span>
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto flex w-full max-w-sm justify-center lg:max-w-none"
          initial={reduce ? false : { opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-square w-full max-w-[300px] sm:max-w-[340px]">
            <motion.div
              className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-accent/30 via-accent-2/20 to-accent-3/15 blur-3xl"
              aria-hidden
              animate={
                reduce
                  ? undefined
                  : {
                      scale: [1, 1.08, 1],
                      opacity: [0.55, 0.85, 0.55],
                    }
              }
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="glass-panel relative flex h-full w-full flex-col items-center justify-center rounded-[2.25rem] !transform-none hover:!translate-y-0">
              <span className="bg-gradient-to-br from-accent via-white to-accent-2 bg-clip-text text-7xl font-semibold tracking-tighter text-transparent sm:text-8xl">
                {profile.monogram}
              </span>
              <span className="mt-5 text-center text-sm uppercase tracking-[0.28em] text-foreground-muted">
                Software · Product · AI
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
