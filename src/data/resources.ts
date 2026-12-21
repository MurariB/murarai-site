// Free downloads in public/resources/. Add a new PDF there and list it here.
export type Resource = { title: string; file: string; kind: string; pages: number; note: string; audience: "student" | "professional" | "both" };

export const RESOURCES: Resource[] = [
  {
    title: "30-Day System Design Challenge",
    file: "/resources/30-day-roadmap.pdf",
    kind: "Roadmap",
    pages: 2,
    note: "One topic a day for 30 days, from how the web works to RAG, with practice designs each week.",
    audience: "student",
  },
  {
    title: "System Design Interview Checklist",
    file: "/resources/interview-checklist.pdf",
    kind: "Checklist",
    pages: 1,
    note: "The 8 steps to walk through any design question in 45 minutes, with phrases that help and common mistakes.",
    audience: "student",
  },
  {
    title: "Scaling Up vs Scaling Out",
    file: "/resources/scaling-cheat-sheet.pdf",
    kind: "Cheat sheet",
    pages: 1,
    note: "When to use each, the stateless checklist and the ASP.NET Core code to share sessions and keys.",
    audience: "both",
  },
  {
    title: "Redis Caching and Distributed Locking",
    file: "/resources/redis-cheat-sheet.pdf",
    kind: "Cheat sheet",
    pages: 1,
    note: "Cache-aside, TTLs, invalidation, cache stampedes and a safe SET NX PX lock with token-checked release.",
    audience: "both",
  },
];
