// Every series on the channel, in watching order.
// When an episode is on YouTube, add its video ID (the part after "v=" in the link) as youtubeId.
export type Episode = { title: string; youtubeId?: string; live?: boolean };
export type Series = {
  slug: string;
  title: string;
  audience: "student" | "professional" | "both";
  description: string;
  cadence: string;
  episodes: Episode[];
};

export const SERIES: Series[] = [
  {
    slug: "system-design",
    title: "System Design Fundamentals",
    audience: "both",
    description: "How real systems scale, stay fast and survive failure, told through one growing app.",
    cadence: "Every other Friday",
    episodes: [
      { title: "Scaling up vs scaling out", live: true },
      { title: "Load balancers" },
      { title: "Stateless APIs and sessions" },
      { title: "Caching strategies with Redis", live: true },
      { title: "CDNs and HTTP caching" },
      { title: "Database indexing with EF Core" },
      { title: "SQL vs NoSQL: how to choose" },
      { title: "Read replicas and read/write splitting" },
      { title: "Sharding and partitioning" },
      { title: "CAP theorem and consistency models" },
      { title: "Concurrency: optimistic vs pessimistic locking" },
      { title: "REST vs gRPC vs GraphQL" },
      { title: "Message queues: SQS, RabbitMQ, Azure Service Bus" },
      { title: "Pub/sub and event-driven architecture" },
      { title: "Idempotency: why retries cause double payments" },
      { title: "The outbox pattern: never lose an event" },
      { title: "Real-time apps with SignalR and WebSockets" },
      { title: "Retries, timeouts and circuit breakers with Polly" },
      { title: "Rate limiting in ASP.NET Core" },
      { title: "Distributed locking", live: true },
      { title: "The saga pattern: transactions across services" },
      { title: "Observability with OpenTelemetry" },
    ],
  },
  {
    slug: "ai-engineering-basics",
    title: "AI Engineering Basics",
    audience: "both",
    description: "How AI models work, how to build with them, and how to run AI features in production.",
    cadence: "Every other Friday",
    episodes: [
      { title: "What an LLM really is: tokens, prediction, the context window" },
      { title: "Why AI makes things up, and how to reduce it" },
      { title: "Prompting that works: instructions, examples, structured output" },
      { title: "Calling an LLM from .NET" },
      { title: "Embeddings: turning meaning into numbers" },
      { title: "Vector databases and similarity search" },
      { title: "RAG end to end" },
      { title: "Tool calling and agents" },
      { title: "Evaluating AI features" },
      { title: "Cost and speed: caching and choosing the right model" },
      { title: "Security: prompt injection and protecting user data" },
      { title: "Prompting vs RAG vs fine-tuning" },
      { title: "Coding with AI agents: a feature with Claude Code, spec to pull request" },
      { title: "Working well with coding agents" },
      { title: "MCP: connecting agents to your tools and data" },
      { title: "Building your own agent in .NET" },
    ],
  },
  {
    slug: "security",
    title: "Security in System Design",
    audience: "both",
    description: "The security questions interviewers ask, and how to implement the answers in .NET.",
    cadence: "From February",
    episodes: [
      { title: "Authentication vs authorisation" },
      { title: "Sessions vs JWTs across many servers" },
      { title: "OAuth 2.0 and OpenID Connect in ASP.NET Core" },
      { title: "Storing passwords safely" },
      { title: "Securing APIs: HTTPS, keys, rate limits, validation, CORS" },
      { title: "Secrets management" },
      { title: "The OWASP Top 10 in .NET" },
      { title: "Service-to-service security and multi-tenant isolation" },
    ],
  },
  {
    slug: "architecture",
    title: "Architecture for Senior Engineers",
    audience: "professional",
    description: "The structural decisions that move you from senior developer to architect.",
    cadence: "Monthly from March",
    episodes: [
      { title: "Monolith vs modular monolith vs microservices" },
      { title: "Clean architecture vs vertical slices, and AI coding agents" },
      { title: "Domain-driven design without the jargon" },
      { title: "CQRS and event sourcing: when they're worth it" },
      { title: "API gateways and backend-for-frontend with YARP" },
      { title: "Designing for cloud portability" },
      { title: "Architecture decision records" },
      { title: "Designing AI systems" },
    ],
  },
  {
    slug: "design-interviews",
    title: "Crack the Design Interview",
    audience: "student",
    description: "Full interview-style walkthroughs of the designs product companies ask about.",
    cadence: "Monthly",
    episodes: [
      { title: "Design a URL shortener" },
      { title: "Design a rate limiter" },
      { title: "Design a notification system" },
      { title: "Design a chat app" },
      { title: "Design a news feed" },
      { title: "Design file storage like Google Drive" },
      { title: "Design a ride-hailing app" },
      { title: "Design an AI chatbot that answers from company documents" },
      { title: "Design an AI customer-support agent" },
    ],
  },
  {
    slug: "production-stories",
    title: "Production Stories",
    audience: "professional",
    description: "Real incidents and lessons from years of shipping .NET systems, with details changed.",
    cadence: "Occasional",
    episodes: [
      { title: "The day our cache took down production" },
      { title: "Making an AWS-based system run without AWS" },
      { title: "The background job that ran four times" },
      { title: "Adding AI to a long-running .NET product" },
      { title: "Working with AI coding agents in a small team" },
    ],
  },
];

export const audienceLabel = { student: "students", professional: "working engineers", both: "students + pros" } as const;
