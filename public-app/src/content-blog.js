export const BLOG = [
  {
    id: "kafka-exactly-once",
    title: "Exactly-once isn't magic: idempotency patterns for Kafka consumers",
    category: "Kafka",
    tags: ["Kafka", "Distributed Systems", "Idempotency"],
    date: "2026-05-28",
    read: 9,
    excerpt: "Kafka's exactly-once semantics solve one half of the problem. The other half — your consumer's side effects — is on you. Here's how I make payment consumers safe to replay.",
    featured: true,
    body: [
      { t: "p", c: "On a payments platform, a duplicate message isn't a cosmetic bug — it's a double charge. When we built the surcharge rules engine on Kafka, the most important property wasn't throughput. It was that re-delivering the same event could never produce a second side effect." },
      { t: "h", c: "What exactly-once actually guarantees" },
      { t: "p", c: "Kafka's transactional producer plus read_committed consumers gives you exactly-once delivery between Kafka topics. The moment your consumer touches an external system — a database, a payment processor, an email — you've left that boundary. The guarantee stops at the broker." },
      { t: "h", c: "The pattern: idempotency keys + a dedupe store" },
      { t: "p", c: "Every event carries a stable idempotency key derived from the business operation, not the message. Before applying a side effect, the consumer checks a Redis-backed dedupe store inside the same logical unit of work." },
      { t: "code", lang: "java", c: 'String key = event.merchantId() + ":" + event.txnId();\nif (!dedupe.firstSeen(key, TTL)) {\n    log.info("skip duplicate {}", key);\n    return; // already processed — safe to replay\n}\nsurchargeService.evaluate(event);' },
      { t: "h", c: "Make the write idempotent too" },
      { t: "p", c: "The dedupe check narrows the window but doesn't close it. The durable fix is an idempotent write: an upsert keyed on the same business key, or a unique constraint that turns a double-apply into a no-op at the database level. Defense in depth — the cache catches the common case fast, the constraint catches the race." },
      { t: "p", c: "The lesson that stuck with me: design consumers assuming every message will be delivered at least twice, because eventually one will be." }
    ]
  },
  {
    id: "96-percent-stored-procedures",
    title: "How we cut API latency 96% by moving logic out of the JVM",
    category: "System Design",
    tags: ["Performance", "PostgreSQL", "Spring Boot"],
    date: "2026-04-15",
    read: 11,
    excerpt: "Our slowest endpoint was doing the database's job in application code. Moving it into PL/pgSQL wasn't elegant — but it was the right call. A case study in measuring before optimizing.",
    featured: true,
    body: [
      { t: "p", c: "The complaint was simple: one report endpoint on our industrial data platform took several seconds under load. The instinct on the team was to add caching. We profiled first." },
      { t: "h", c: "The data was already there — we kept moving it" },
      { t: "p", c: "The endpoint fetched thousands of rows across several tables, materialized them as JPA entities, then aggregated in Java. Most of the cost was serialization and round-trips — pulling data out of Postgres only to compute something Postgres computes natively." },
      { t: "h", c: "Pushing computation to the data" },
      { t: "p", c: "We rewrote the hot path as a PL/pgSQL stored procedure that did the aggregation set-based, in the database, and returned a small result. The JVM went from orchestrating thousands of objects to handling one compact response." },
      { t: "code", lang: "sql", c: "CREATE FUNCTION asset_rollup(plant_id BIGINT, window_h INT)\nRETURNS TABLE(metric TEXT, value NUMERIC) AS $$\n  SELECT m.name, avg(r.value)\n  FROM readings r JOIN metrics m ON m.id = r.metric_id\n  WHERE r.plant_id = plant_id\n    AND r.ts > now() - (window_h || ' hours')::interval\n  GROUP BY m.name;\n$$ LANGUAGE sql STABLE;" },
      { t: "h", c: "The tradeoff" },
      { t: "p", c: "Business logic in the database has real costs — it's harder to test, version, and reason about than Java. We accepted that deliberately for this one hot path, kept it behind a clear interface, and documented why. A 96% latency drop on the platform's worst endpoint earned the exception." },
      { t: "p", c: "Optimization is a negotiation, not a religion. Measure, find where the work actually happens, and move the work — not your assumptions." }
    ]
  },
  {
    id: "agentic-workflows-camunda",
    title: "Agents need a spine: pairing LangGraph with a real BPM engine",
    category: "GenAI",
    tags: ["Agentic AI", "LangGraph", "Camunda", "Workflow"],
    date: "2026-03-30",
    read: 8,
    excerpt: "LLM agents are great at deciding and terrible at remembering. For enterprise claims automation, we gave the reasoning to LangGraph and the durability to Camunda. Here's why the split works.",
    body: [
      { t: "p", c: "An insurance claim can take days and touch a dozen systems. You can't hold that in an agent's context window, and you can't afford to lose state if a process crashes overnight. Pure-LLM orchestration falls over on exactly the cases that matter most." },
      { t: "h", c: "Two different jobs" },
      { t: "p", c: "We treat the LLM layer (LangGraph) as the part that reasons about a single decision: classify this document, extract these fields, choose the next action. We treat the BPM engine (Camunda) as the part that remembers — the durable, auditable backbone that survives restarts and enforces the long-running process." },
      { t: "h", c: "The handoff" },
      { t: "p", c: "Camunda owns the process instance and its state. When it reaches a service task that needs judgment, it calls into a LangGraph graph, which returns a structured decision. Camunda records it, advances the token, and moves on. The agent never has to remember what happened yesterday — the engine does." },
      { t: "p", c: "The payoff was an 80% drop in straight-through-processing time, but the real win was trust: every agent decision is grounded, recorded, and replayable. In regulated domains, auditability isn't a feature — it's the price of entry." }
    ]
  },
  {
    id: "gitops-argocd",
    title: "GitOps made our deploys boring — and that was the point",
    category: "Kubernetes",
    tags: ["Argo CD", "GitOps", "Kubernetes", "CI/CD"],
    date: "2026-02-18",
    read: 6,
    excerpt: "Before Argo CD, releasing a microservice meant a checklist and a held breath. After, it meant a merged PR. The most valuable thing automation buys you is the absence of drama.",
    body: [
      { t: "p", c: "We had a dozen microservices across multiple Kubernetes clusters and no single source of truth for what was actually running where. Deploys were manual, environments drifted, and rollbacks meant archaeology." },
      { t: "h", c: "Git as the source of truth" },
      { t: "p", c: "With Argo CD, the desired state of every cluster lives in Git. A merge is a deploy; a revert is a rollback. Drift is detected and reconciled automatically. The cluster's job becomes converging on what the repo says — nothing more." },
      { t: "p", c: "The cultural shift mattered more than the tooling. Releases stopped being events. They became as unremarkable as merging code, which is exactly what they should be." }
    ]
  },
  {
    id: "promotions-system-thinking",
    title: "Three promotions in three years wasn't about working harder",
    category: "Career Growth",
    tags: ["Career", "Growth", "Engineering"],
    date: "2026-01-22",
    read: 7,
    excerpt: "The thing that moved my career wasn't output. It was steadily widening the radius of what I'd take responsibility for — from a ticket, to a feature, to a system, to an outcome.",
    body: [
      { t: "p", c: "I joined HighRadius as a trainee and left as a Software Engineer 1, with three promotions in between. People ask what I did differently. The honest answer is that I kept enlarging the unit of work I considered mine." },
      { t: "h", c: "The radius of ownership" },
      { t: "p", c: "Early on, the job was the ticket. Then it became the feature — including the edge cases nobody specced. Then it became the system — its performance, its on-call burden, its blast radius. Eventually it became the outcome: did revenue move, did onboarding get faster, did the metric change." },
      { t: "p", c: "Each promotion followed the radius, not the other way around. You don't get handed scope and then grow into it. You quietly take responsibility for more than your title implies, and the title catches up." }
    ]
  },
  {
    id: "spring-boot-stateless",
    title: "Going stateless: what it really takes to scale a Spring Boot service horizontally",
    category: "Spring Boot",
    tags: ["Spring Boot", "Scalability", "AWS"],
    date: "2025-12-09",
    read: 8,
    excerpt: "Autoscaling does nothing for you if your service holds session state in memory. The unglamorous work of becoming stateless is what makes the scaling button work.",
    body: [
      { t: "p", c: "We wanted AWS autoscaling to actually help during load spikes. It didn't — at first. New instances came up and immediately broke sessions, because state lived in the JVM heap of whichever node you happened to hit." },
      { t: "h", c: "Evicting state from the instance" },
      { t: "p", c: "We moved session state to a shared store, made every request self-describing, and ensured any instance could serve any request. Static assets moved behind a CDN; health and readiness moved to Spring Boot Actuator so the autoscaler knew the truth about each node." },
      { t: "p", c: "Only then did the scaling button mean something. Statelessness isn't a checkbox — it's the precondition that makes everything else about scaling possible." }
    ]
  }
];

export const NOTES = [
  { id: "n1", date: "2026-06-08T09:12:00", tags: ["Kafka"], likes: 41, text: "Reminder to self: consumer lag is a symptom, not a metric. Before you scale partitions, find out whether you're slow because of throughput or because one poison message is being retried into oblivion." },
  { id: "n2", date: "2026-06-04T18:40:00", tags: ["GenAI", "MCP"], likes: 67, text: "MCP finally makes \"give the agent a tool\" feel like defining an API instead of prompt-engineering a hope. The boring interface is the breakthrough." },
  { id: "n3", date: "2026-05-30T11:05:00", tags: ["Java"], likes: 33, text: "Java records + sealed interfaces have quietly turned a lot of my \"is this a valid state?\" runtime checks into compile errors. The best bug is the one the compiler won't let you write." },
  { id: "n4", date: "2026-05-21T20:15:00", tags: ["System Design"], likes: 58, text: "Caching is a loan against correctness. Cheap to take out, brutal to service when invalidation comes due. Take the loan on purpose, never by accident." },
  { id: "n5", date: "2026-05-12T08:33:00", tags: ["Career"], likes: 72, text: "The most senior thing I've watched engineers do isn't writing clever code — it's deleting code, scope, and meetings that don't need to exist. Subtraction is underrated." },
  { id: "n6", date: "2026-05-03T16:50:00", tags: ["Performance"], likes: 29, text: "Profiled before I optimized today and the bottleneck was, as always, not where I'd have bet money. Intuition is a hypothesis, not evidence." },
  { id: "n7", date: "2026-04-26T13:20:00", tags: ["Kubernetes"], likes: 38, text: "If a rollback is scary, you don't have a rollback — you have a hope. GitOps turned ours into a git revert. Boring deploys are a feature." },
  { id: "n8", date: "2026-04-18T21:02:00", tags: ["Spring Boot"], likes: 24, text: "Spent the afternoon turning a 600-line service method into six small ones with names. Wrote zero new logic. Code review took five minutes instead of forty." }
];
