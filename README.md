# Nixon Paul — Portfolio

Dark, premium, scrolly-telling personal portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick start

```bash
cd ~/portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve production build
```

## Edit content (no redesign needed)

All copy lives under `src/content/`:

| File | What to edit |
|------|----------------|
| `profile.ts` | Name, tagline, about, education |
| `skills.ts` | Full-stack skill groups |
| `experience.ts` | **1** work entry (replace placeholder) |
| `certifications.ts` | **1** certification (replace placeholder) |
| `projects.ts` | **Append** project objects; set `featured: true` for hero cards |
| `caseStudies.ts` | Deep dives linked by `projectId` |
| `timeline.ts` | Journey events |
| `writing.ts` | Articles / notes (empty = “coming soon”) |
| `social.ts` | Email, GitHub, LinkedIn, resume link |
| `site.ts` | Nav, SEO title, site URL, footer line |

### Add a project

```ts
// src/content/projects.ts
{
  id: "my-app",
  name: "My App",
  summary: "…",
  problem: "…",
  solution: "…",
  stack: ["Next.js", "…"],
  features: ["…"],
  links: { live: "https://…", github: "https://…" },
  featured: true, // or false for secondary grid
},
```

### Before you go live

1. Replace `YOUR_EMAIL@example.com` and social URLs in `social.ts`
2. Set `siteConfig.url` in `site.ts` to your domain
3. Drop a real PDF at `public/resume.pdf` (resume buttons point there)
4. Replace work / certification / project placeholders
5. Optional: add `public/og-image.png` (1200×630)

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion (respects `prefers-reduced-motion`)
- Lucide icons

## Deploy

Push to GitHub and import on [Vercel](https://vercel.com). No backend required.
