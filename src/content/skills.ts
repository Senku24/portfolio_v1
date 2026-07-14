import type { SkillCategory } from "@/types/content";

/** Full-stack software engineer skill catalog — edit freely, no proficiency %. */
export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Accessibility (a11y)",
      "Framer Motion",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "GraphQL",
      "Python",
      "Authentication / JWT",
      "API Design",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma / ORMs", "SQL"],
  },
  {
    name: "Cloud / DevOps",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "CI/CD",
      "Linux",
      "AWS (core)",
      "Vercel / Netlify",
    ],
  },
  {
    name: "AI / ML",
    skills: [
      "Python ML basics",
      "LLM APIs",
      "TensorFlow.js",
      "Model integration",
    ],
  },
  {
    name: "Tools / Workflow",
    skills: [
      "VS Code",
      "Postman",
      "npm / pnpm",
      "Figma (read)",
      "Agile / Scrum",
      "Jest / React Testing Library",
      "Debugging",
    ],
  },
];
