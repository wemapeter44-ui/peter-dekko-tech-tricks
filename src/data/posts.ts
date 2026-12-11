import type { Post } from "@/types";

export const posts: Post[] = [
  {
    slug: "hello-tech-hub",
    title: "Hello, Tech Hub",
    excerpt:
      "Welcome to the PDT Softwares Tech Hub: tutorials, build notes and lessons learned from building real software.",
    date: "2026-01-01",
    readingTime: "3 min read",
    tags: ["Announcement"],
    featured: true,
    content: `Welcome. This is where I publish tutorials, build notes and lessons learned from real projects.

## Why this space exists

Every project I work on teaches me something that never makes it into documentation. The bug that cost me a weekend. The architecture decision I'd reverse. The library that promised everything and delivered little.

This blog is where those lessons live. Short, honest and written for other developers, and for my future self.

## What to expect

Tutorials are practical, code-first walkthroughs covering React, Supabase, Tailwind, deployment on Vercel, and the small details that make a project feel polished.

Build notes explain how I built specific features, such as handling teachers who teach several subjects, tracking competency levels, or adding AI features without heavy data use.

Lessons learned cover mistakes, trade-offs and decisions I'd repeat or avoid, with the real project context and no fluff.

## First series: Smart Mwalimu

The first series will look at Smart Mwalimu, a teacher portal for Kenyan secondary schools adapting to the Competency-Based Curriculum (CBC). Planned topics include:

- Designing for CBC while still supporting 8-4-4 users
- Keeping real-time updates smooth, and why I may simplify them
- Using Gemini for lesson plans and class insights
- Deploying a React and Supabase app on Vercel

## Who this is for

If you're building software for schools, businesses or yourself, and you want honest notes instead of marketing, you'll find something useful here.

## Follow along

New posts will appear on the Tech Hub page.

Let's build.`,
  },
];