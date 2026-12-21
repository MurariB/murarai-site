// Your YouTube videos. Add the video ID (the part after "v=" in the URL)
// once a video is live; until then the card shows "Coming soon".
export type Video = {
  title: string;
  series: string;
  episode?: string;
  duration: string;
  audience: "student" | "professional" | "both";
  youtubeId?: string;
  summary: string;
};

export const VIDEOS: Video[] = [
  {
    title: "Scaling Up vs Scaling Out",
    series: "System Design Series",
    episode: "Ep 1",
    duration: "10 min",
    audience: "both",
    summary:
      "Follow CartFlow from one server to Black Friday: vertical vs horizontal scaling, and why stateless servers matter.",
  },
  {
    title: "How Redis Caching Works (and Distributed Locking)",
    series: "Draw It Out",
    duration: "2 min",
    audience: "both",
    summary: "Cache-aside, TTLs, invalidation, cache stampedes and the SET NX lock, animated in two minutes.",
  },
  {
    title: "Load Balancers",
    series: "System Design Series",
    episode: "Ep 2",
    duration: "10 min",
    audience: "both",
    summary: "How a load balancer picks a server, health checks, and what happens when it picks wrong.",
  },
];
