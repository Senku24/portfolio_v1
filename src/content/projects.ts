import type { Project } from "@/types/content";

/**
 * Append more Project objects below.
 * Set featured: true for premium cards; others appear in the secondary grid.
 */
export const projects: Project[] = [
  {
    id: "placeholder-1",
    name: "Project Name",
    summary: "One-line summary — replace with a real build.",
    problem:
      "Describe the user or business problem this project set out to solve.",
    solution:
      "Summarize the approach: architecture, key decisions, and what you shipped.",
    impact: "Optional metric or outcome — e.g. faster load, users reached, time saved.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    features: [
      "Core feature one",
      "Core feature two",
      "Core feature three",
    ],
    links: {
      live: "#",
      github: "#",
      caseStudy: "#case-studies",
    },
    featured: true,
  },
  // Add more projects here.
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
