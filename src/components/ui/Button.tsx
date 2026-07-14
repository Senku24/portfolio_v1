"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "icon";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  external?: boolean;
  "aria-label"?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  onClick,
  external,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium",
    variant === "primary" && "liquid-glass-primary",
    variant === "ghost" &&
      "border-transparent bg-transparent shadow-none backdrop-blur-md hover:border-white/15",
    variant === "icon" && "liquid-glass-icon !p-0",
    className,
  );

  if (href) {
    const isExternal =
      external ?? (href.startsWith("http") || href.startsWith("mailto:"));
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export type { ButtonProps };
