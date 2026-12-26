// The AI Engineering with Murari stack: what you learn, layer by layer (top to bottom).
export type Layer = {
  name: string;
  desc: string;
  audience: "student" | "professional" | "both";
  href: string;
  cta: string;
  ai?: boolean;
};

export const STACK: Layer[] = [
  {
    name: "AI engineering",
    desc: "LLM APIs in .NET, RAG, agents and AI coding tools like Claude, and keeping AI features fast, cheap, secure and reliable.",
    audience: "both",
    href: "/ai-engineering",
    cta: "AI concepts, explained",
    ai: true,
  },
  {
    name: "Production and architecture",
    desc: "Reliability, observability, modular monoliths vs microservices, and the decisions behind them.",
    audience: "professional",
    href: "/series/architecture",
    cta: "Architecture series",
  },
  {
    name: "System design",
    desc: "Scaling, load balancers, caching, queues and databases, explained through animated stories.",
    audience: "both",
    href: "/series/system-design",
    cta: "System Design series",
  },
  {
    name: "Foundations",
    desc: "Programming, SQL, HTTP and APIs: the base every interview and every system stands on.",
    audience: "student",
    href: "/roadmaps#students",
    cta: "Student roadmap",
  },
];
