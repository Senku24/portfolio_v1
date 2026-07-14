import type { CaseStudy } from "@/types/content";

/** Optional deep-dive — tied to a project id. Leave empty for “coming soon”. */
export const caseStudies: CaseStudy[] = [
  {
    projectId: "placeholder-1",
    title: "Case Study: Project Name",
    context:
      "Set the scene: who the users were, what environment you were building in, and why the work mattered.",
    challenge:
      "What made this hard — constraints, scale, tech debt, or ambiguous requirements.",
    approach:
      "How you broke the problem down, what you prototyped, and how you validated direction.",
    architecture:
      "High-level system shape: frontend, API, data, and any AI or third-party services.",
    results:
      "What improved after shipping — qualitative wins and numbers if you have them.",
    lessons:
      "What you would repeat, what you would change, and how it sharpened your engineering judgment.",
  },
];
