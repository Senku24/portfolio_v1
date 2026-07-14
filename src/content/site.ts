import type { NavItem, TrustStat } from "@/types/content";
import { profile } from "./profile";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} — ${profile.title}`,
  description: profile.description,
  url: "https://nixonpaul.dev", // update when you deploy
  ogImage: "/og-image.png",
  footerLine: "I build things that work.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const trustStats: TrustStat[] = [
  { label: "Focus", value: "Full-stack" },
  { label: "Education", value: "VIT Vellore" },
  { label: "Degree", value: "M.Tech (Int.) CS" },
  { label: "Stack", value: "React · Node · TS" },
];
