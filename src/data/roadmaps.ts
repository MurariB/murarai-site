export type Stage = { title: string; why: string; topics: string[] };

// Students: from first program to an AI engineering role, via placements.
export const STUDENT_ROADMAP: Stage[] = [
  {
    title: "Programming and problem solving",
    why: "Every interview starts here, and AI tools can't do this part of the interview for you.",
    topics: ["One language in depth: Python, C# or Java", "Arrays, strings, hashing, recursion", "Git and GitHub from day one"],
  },
  {
    title: "Databases and SQL",
    why: "Almost every system, AI apps included, comes back to the data.",
    topics: ["Tables, keys and joins", "Indexes and why queries get slow", "SQL vs NoSQL, in plain terms"],
  },
  {
    title: "How web apps work",
    why: "You can't design or secure a system you can't picture.",
    topics: ["HTTP, REST APIs and status codes", "What happens when you open a URL", "Build and deploy one small API end to end"],
  },
  {
    title: "Coding with AI assistants",
    why: "Tools like Claude make you faster, as long as you understand what they write.",
    topics: [
      "Use Claude or GitHub Copilot to explain code, find bugs and suggest tests",
      "Try an AI coding agent such as Claude Code on a small project",
      "Read and test every change it makes before you keep it",
      "Rule for interviews: you must be able to explain every line yourself",
    ],
  },
  {
    title: "System design basics",
    why: "Product companies ask this even for fresher roles.",
    topics: ["Scaling up vs scaling out", "Load balancers", "Caching with Redis", "Stateless servers"],
  },
  {
    title: "Security basics",
    why: "Interviewers often ask \"how would you secure this design?\"",
    topics: [
      "Authentication vs authorisation",
      "Sessions vs JWTs, and how logins work across servers",
      "Storing passwords safely: hashing, never plain text",
      "HTTPS, SQL injection and cross-site scripting, in plain terms",
    ],
  },
  {
    title: "AI fundamentals",
    why: "Know how the models work before you build on them.",
    topics: [
      "What an LLM is: tokens, context window, next-word prediction",
      "Why models make things up, and how to reduce it",
      "Prompting that works: instructions, examples, structured output",
      "Call a model API (such as the Claude API) from your own code",
    ],
  },
  {
    title: "Building AI apps",
    why: "This is the core of an AI engineering role.",
    topics: [
      "Embeddings and vector search",
      "RAG: answering questions from your own documents",
      "Tool calling: letting the model use your functions",
      "A simple agent that plans and completes a multi-step task",
    ],
  },
  {
    title: "Classic interview designs",
    why: "Practise talking through a design out loud, step by step.",
    topics: ["URL shortener", "Rate limiter", "Chat app", "A chatbot that answers from company documents"],
  },
  {
    title: "Projects and your resume",
    why: "One deployed project you can explain beats five tutorials.",
    topics: [
      "Build and deploy a RAG app, for example over your college notes",
      "Write a one-page design doc with a diagram and your security choices",
      "Put the link, the diagram and what you learned on your resume",
    ],
  },
];

// Working engineers: from .NET developer to architect and AI engineer.
export const PRO_ROADMAP: Stage[] = [
  {
    title: "Data at scale",
    why: "Most production problems are data problems.",
    topics: ["Indexing and query plans (EF Core)", "Read replicas and sharding", "Concurrency: optimistic vs pessimistic"],
  },
  {
    title: "Communication between services",
    why: "Where systems quietly lose data and money.",
    topics: ["Queues and pub/sub", "Idempotency and retries", "The outbox pattern"],
  },
  {
    title: "Reliability",
    why: "Systems fail. Senior engineers plan for it.",
    topics: ["Timeouts, retries and circuit breakers", "Rate limiting", "Distributed locks", "Observability with OpenTelemetry"],
  },
  {
    title: "Security implementation",
    why: "Security designed in from the start costs far less than security added after an incident.",
    topics: [
      "OAuth 2.0, OpenID Connect and JWT validation in ASP.NET Core",
      "Secrets in AWS Secrets Manager or Azure Key Vault, never in appsettings",
      "OWASP Top 10 fixes: injection, broken access control, cross-site scripting",
      "Service-to-service auth: IAM roles, managed identities, mTLS",
      "Multi-tenant data isolation and audit logging",
    ],
  },
  {
    title: "Architecture",
    why: "Choosing structure, and explaining why.",
    topics: ["Modular monolith vs microservices", "Clean architecture and DDD", "CQRS and event sourcing", "Writing decision records"],
  },
  {
    title: "AI fundamentals for engineers",
    why: "Model behaviour, cost and limits shape every AI design decision.",
    topics: [
      "Tokens, context windows, latency and cost per request",
      "Prompting, system prompts and structured (JSON) output",
      "Choosing a model: capability vs speed vs price",
      "Hallucinations and how to design around them",
    ],
  },
  {
    title: "Building AI features in .NET",
    why: "Your backend skills are what turn a demo into a product.",
    topics: [
      "Calling models through Microsoft.Extensions.AI, Semantic Kernel or a provider SDK",
      "Embeddings and vector stores: pgvector, Redis, Azure AI Search",
      "RAG pipelines: chunking, retrieval, citations",
      "Tool calling: exposing your APIs to the model safely",
    ],
  },
  {
    title: "Agentic development",
    why: "AI agents are changing both how software is written and what it can do.",
    topics: [
      "Coding agents in your workflow: Claude Code, GitHub Copilot agent mode",
      "Giving agents clear specs, tests and small tasks, and reviewing what they produce",
      "MCP (Model Context Protocol): connecting agents to your tools and data",
      "Building agents: multi-step plans, tool use, human approval for risky actions",
    ],
  },
  {
    title: "AI in production",
    why: "The hard part of AI engineering is making it reliable.",
    topics: [
      "Evaluations: testing AI features like any other code",
      "Cost and speed: caching LLM calls, routing to cheaper models",
      "Guardrails: prompt injection, PII and data leakage",
      "Monitoring, fallbacks and rate limits for model APIs",
    ],
  },
  {
    title: "Leading as an AI architect",
    why: "Architects decide where AI belongs, and where it doesn't.",
    topics: [
      "Designing systems that combine classic services with AI components",
      "Decision records for model, vendor and data choices",
      "Setting team practices for AI-assisted development and code review",
    ],
  },
];
