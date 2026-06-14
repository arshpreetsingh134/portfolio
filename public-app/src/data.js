const DATA = {
  profile: {
    name: "Arshpreet Singh Bhatia",
    role: "Senior Software Engineer",
    location: "Hyderabad, India",
    email: "arshpreetsingh134@gmail.com",
    phone: "+91 90235 05758",
    headline: "Building scalable software systems that solve real business problems.",
    subheadline: "I design and operate distributed systems, cloud-native platforms, and business-critical software across the payments, manufacturing, and insurance domains — increasingly at the intersection of classical engineering and Agentic AI.",
    tagline: "Java · Spring Boot · Microservices · React · GenAI",
    links: {
      linkedin: "https://linkedin.com/in/arshpreet-singh-bhatia",
      github: "https://github.com/arshpreetsingh134",
      leetcode: "https://leetcode.com/arshpreetsingh134",
      email: "mailto:arshpreetsingh134@gmail.com"
    },
    stats: [
      { value: "4+", label: "Years building" },
      { value: "3", label: "Promotions in <3 yrs" },
      { value: "10k+", label: "Concurrent users served" },
      { value: "4", label: "Domains shipped in" }
    ]
  },

  about: [
    "I'm a full-stack engineer who likes the unglamorous parts — the integration layer nobody wants to own, the endpoint that's slow under load, the workflow that breaks at scale. Over the last four years I've worked across payments, manufacturing intelligence, and InsurTech, designing systems that have to be correct, observable, and fast while real money and real operations depend on them.",
    "My core is backend and system design: Java and Spring Boot services, event-driven architectures on Kafka, distributed systems, and the database and caching work that makes them hold up. I'm equally comfortable in React, Angular, and Next.js when a system needs a front end worth using.",
    "Lately my work has moved toward Agentic AI — orchestrating LLM-driven workflows with LangGraph, FastAPI, and MCP to automate processes that used to need a person in the loop. I care about product outcomes, not just clean code: the systems I'm proud of moved a metric — revenue, latency, settlement time, onboarding speed."
  ],

  experience: [
    {
      company: "PostQode",
      logo: "PQ",
      location: "Hyderabad",
      role: "Senior Software Engineer",
      period: "Mar 2026 — Present",
      current: true,
      summary: "Building LLM-driven automation for enterprise insurance — composable AI agents wired into real line-of-business processes.",
      stack: ["Python", "FastAPI", "LangGraph", "Camunda BPM", "Next.js", "MCP"],
      achievements: [
        "Designed and built an LLM-driven automation platform for Australia's leading general insurer, orchestrating end-to-end motor-insurance workflows — cutting Straight-Through Processing time by 80%.",
        "Leading development of an Agentic Insurance Claims Platform with an in-house Agent Studio and Knowledge Graph, letting enterprise teams compose AI agents with tools, skills, and MCP integrations just by describing use cases, tasks, and personas."
      ],
      impact: { value: "80%", label: "lower STP time" }
    },
    {
      company: "GE Vernova",
      logo: "GE",
      location: "Hyderabad",
      role: "Software Engineer 2",
      period: "Nov 2024 — Feb 2026",
      summary: "Owned core integration of an industrial data platform connecting ERP, MES, SCADA, and Historian systems for global manufacturing customers.",
      stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "AWS", "JMeter"],
      achievements: [
        "Owned the design of core integration components of Proficy Data Hub — a Spring Boot microservices + Angular platform enabling interoperability across ERP, MES, SCADA, and Historian systems.",
        "Cut API response time by 96% on the platform's most complex endpoints by migrating heavy JPA query logic into optimized PL/pgSQL stored procedures.",
        "Led platform-wide performance testing for 10,000+ concurrent users; automated the JMeter suite and tuned latency end-to-end via caching, indexing, and payload optimization.",
        "Introduced AWS autoscaling, stateless session management, Cloudflare CDN for static assets, and Spring Boot Actuator health monitoring to improve scalability and cut manual ops.",
        "Initiated and led a GenAI proof of concept: a natural-language MCP interface letting users perform CRUD conversationally instead of navigating the UI."
      ],
      impact: { value: "96%", label: "faster APIs" }
    },
    {
      company: "HighRadius Technologies",
      logo: "HR",
      location: "Hyderabad",
      role: "Software Engineer → grew from Trainee",
      period: "Aug 2021 — Nov 2024",
      summary: "Joined as a trainee and earned three promotions in under three years, building the payments and surcharge systems behind a global FinTech product.",
      stack: ["Java", "Spring Boot", "Kafka", "Redis", "React", "Argo CD", "Kubernetes"],
      achievements: [
        "Software Engineer 1 — Built an event-driven rules management system (Java, Spring Boot, Kafka, Redis, React) to automate dynamic surcharge evaluation across high-volume payment transactions.",
        "Built Argo CD GitOps pipelines that standardized microservice deployments across Kubernetes clusters, eliminating manual release steps; automated payments API testing with Karate.",
        "ASE 2 — Owned the Digital Payments Add-on (Java, Kafka, MySQL, Apache Camel, Netflix Eureka), a secure ERP↔gateway integration layer that drove a 45% increase in annual product revenue.",
        "Built the Global Account Updater (Spring Batch + React) to automate card re-tokenization, improving payment success rates and retention.",
        "ASE 1 — Integrated GIACT identity verification into the ACH flow; automated merchant config cloning to cut onboarding time by 90%.",
        "Mentored junior engineers on API design, SOLID principles, and code-review standards."
      ],
      impact: { value: "45%", label: "revenue growth" }
    }
  ],

  systems: [
    {
      id: "agentic-claims",
      name: "Agentic Insurance Claims Platform",
      org: "PostQode",
      tagline: "Composable AI agents orchestrating the full motor-claims lifecycle.",
      problem: "Insurance claims handling is slow, manual, and rules-heavy. STP rates stall because every non-standard claim falls back to a human, and workflow logic is brittle and scattered across systems.",
      challenges: [
        "Orchestrating long-running, stateful agent workflows reliably across Camunda BPM and LangGraph.",
        "Letting non-engineers compose agents with tools, skills, and MCP integrations safely.",
        "Grounding LLM decisions in an enterprise Knowledge Graph to keep outputs auditable."
      ],
      highlights: ["Claims lifecycle", "Workflow orchestration", "Document processing", "Integration architecture"],
      stack: ["Python", "FastAPI", "LangGraph", "Camunda BPM", "Next.js", "MCP", "Knowledge Graph"],
      metric: { value: "80%", label: "reduction in STP time" }
    },
    {
      id: "proficy-datahub",
      name: "Manufacturing Data Aggregation Platform",
      org: "GE Vernova · Proficy Data Hub",
      tagline: "An industrial data backbone unifying ERP, MES, SCADA, and Historian.",
      problem: "Global manufacturers run a patchwork of operational systems that don't talk to each other. Reporting requires manual data wrangling, and the platform's heaviest endpoints buckled under enterprise-scale load.",
      challenges: [
        "Normalizing heterogeneous industrial data into a coherent reporting model.",
        "Sustaining sub-second responses for 10,000+ concurrent users on complex queries.",
        "Making the system cloud-native and self-healing without ballooning ops cost."
      ],
      highlights: ["Data ingestion", "Data normalization", "Enterprise reporting", "Cloud architecture"],
      stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "PL/pgSQL", "AWS", "JMeter"],
      metric: { value: "96%", label: "faster on complex endpoints" }
    },
    {
      id: "payments-surcharge",
      name: "Payment Gateway & Surcharge Platform",
      org: "HighRadius Technologies",
      tagline: "Event-driven rules engine evaluating surcharges on high-volume payments.",
      problem: "Surcharge rules vary by merchant, card, and region and change constantly. Evaluating them inline on every transaction — without adding latency or risking revenue leakage — demanded an event-driven design.",
      challenges: [
        "Evaluating dynamic rules in real time across high transaction volume.",
        "Keeping the ERP↔gateway integration layer secure and PCI-compliant.",
        "Standardizing deployments across Kubernetes clusters via GitOps."
      ],
      highlights: ["Transaction processing", "Event-driven architecture", "Scalability", "Reliability"],
      stack: ["Java", "Spring Boot", "Kafka", "Redis", "React", "Apache Camel", "Argo CD"],
      metric: { value: "45%", label: "annual revenue growth" }
    }
  ],

  projects: [
    {
      name: "Voice Interface Agent",
      type: "AI Assistant",
      desc: "A multi-agent system that operates a development environment by voice. A listener captures audio, a parser transcribes and extracts intent, a coordinator routes to specialized agents, and a responder speaks the result — e.g. \"summarize PR #45 and email it.\"",
      stack: ["Python", "LangGraph", "Claude API", "Multi-Agent"],
      metrics: [{ v: "4", l: "coordinated agents" }, { v: "Voice", l: "first interface" }],
      github: "https://github.com/arshpreetsingh134",
      demo: "#",
      featured: true
    },
    {
      name: "AI Invoice Management System",
      type: "FinTech · ML",
      desc: "A B2B dashboard that predicts invoice settlement dates using a Random Forest regression model trained on real customer payment patterns — turning AR collections from reactive to predictive.",
      stack: ["Java", "Spring Boot", "Hibernate", "React", "MySQL"],
      metrics: [{ v: "ML", l: "settlement prediction" }, { v: "B2B", l: "AR automation" }],
      github: "https://github.com/arshpreetsingh134",
      demo: "#"
    },
    {
      name: "Agentic Claims Platform",
      type: "InsurTech",
      desc: "Enterprise platform letting teams compose AI agents — with tools, skills, and MCP integrations — into existing claims processes. Built around an in-house Agent Studio and Knowledge Graph.",
      stack: ["FastAPI", "LangGraph", "Camunda", "Next.js", "MCP"],
      metrics: [{ v: "80%", l: "lower STP time" }, { v: "Agent", l: "studio + KG" }],
      github: "#",
      demo: "#"
    },
    {
      name: "Manufacturing Analytics Platform",
      type: "Industrial · IoT",
      desc: "Integration and reporting layer for industrial data across ERP, MES, SCADA, and Historian systems, with performance tuned for ten-thousand-user enterprise deployments.",
      stack: ["Spring Boot", "Angular", "PostgreSQL", "AWS"],
      metrics: [{ v: "10k+", l: "concurrent users" }, { v: "96%", l: "faster queries" }],
      github: "#",
      demo: "#"
    }
  ],

  skills: [
    { group: "Languages", items: ["Java (8–17)", "Python", "JavaScript", "TypeScript", "SQL"] },
    { group: "Backend", items: ["Spring Boot", "Spring MVC", "Spring Batch", "Hibernate / JPA", "REST APIs", "Microservices", "Apache Camel", "Netflix Eureka", "FastAPI"] },
    { group: "Frontend", items: ["React.js", "Redux", "Angular", "Next.js"] },
    { group: "Data & Caching", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Schema Design", "Query Optimization", "Indexing"] },
    { group: "Messaging", items: ["Apache Kafka", "Event-Driven Architecture"] },
    { group: "Cloud & DevOps", items: ["AWS (EC2 · S3 · RDS · EKS)", "Docker", "Kubernetes", "Jenkins", "Argo CD", "GitOps", "CI/CD"] },
    { group: "GenAI", items: ["LLM Integration", "Agentic AI", "RAG", "Fine-Tuning", "MCP", "LangGraph"] },
    { group: "Testing", items: ["JUnit", "Mockito", "Karate", "Karma / Jasmine", "JMeter"] },
    { group: "Core CS", items: ["System Design (HLD/LLD)", "Distributed Systems", "Concurrency", "Data Structures", "SOLID", "OOP"] }
  ],

  timeline: [
    {
      year: "2018 — 2022",
      title: "B.Tech, Computer Science",
      org: "Chandigarh University",
      kind: "education",
      desc: "Built the fundamentals — DSA, systems, OOP. Graduated with 8.18/10 CGPA while competing in global programming contests.",
      tech: ["DSA", "OOP", "Algorithms"]
    },
    {
      year: "2021 — 2024",
      title: "Software Engineer",
      org: "HighRadius Technologies",
      kind: "work",
      desc: "Entered FinTech as a trainee and earned three promotions in under three years, building event-driven payments and surcharge systems.",
      tech: ["Java", "Spring Boot", "Kafka", "React", "Kubernetes"]
    },
    {
      year: "2024 — 2026",
      title: "Software Engineer 2",
      org: "GE Vernova",
      kind: "work",
      desc: "Moved into manufacturing intelligence — owning integration and performance for a cloud-native industrial data platform, and leading a GenAI POC.",
      tech: ["Spring Boot", "Angular", "AWS", "PostgreSQL", "MCP"]
    },
    {
      year: "2026 — Now",
      title: "Senior Software Engineer",
      org: "PostQode",
      kind: "work",
      current: true,
      desc: "Building Agentic AI for enterprise insurance — orchestrating LLM-driven claims automation with LangGraph, Camunda, and MCP.",
      tech: ["Python", "FastAPI", "LangGraph", "Camunda", "Next.js"]
    },
    {
      year: "Ahead",
      title: "Staff Engineer · Architect · Leadership",
      org: "Future goals",
      kind: "future",
      desc: "Growing toward technical architecture and engineering leadership — owning system direction across teams while staying close to the code.",
      tech: ["Staff Engineer", "Technical Architect", "Eng Leadership"]
    }
  ],

  achievements: [
    { title: "Three promotions in under three years", org: "Trainee → Senior Software Engineer", icon: "trending", desc: "Consistent recognition for impact, ownership, and product understanding across roles." },
    { title: "Winner — TCS CodeVita", org: "Inter-college coding contest", icon: "trophy", desc: "Took first place in TCS's competitive programming contest." },
    { title: "Ranked 175th — Google Hash Code", org: "Global team programming", icon: "globe", desc: "Top-tier finish in Google's worldwide team-based programming competition." },
    { title: "Stellar Local Lead — NASA Space Apps", org: "Climate change × ML", icon: "rocket", desc: "Led a team addressing climate change through machine learning at NASA's Space Apps Challenge." },
    { title: "Fresher of the Year & Award of Applause", org: "HighRadius · 2023", icon: "award", desc: "Recognized for product stability and resolving complex production engineering challenges." },
    { title: "Highako of the Quarter", org: "HighRadius · 2022", icon: "star", desc: "Internal award for excellence in product understanding and delivery." }
  ],

  education: {
    degree: "B.Tech in Computer Science & Engineering",
    school: "Chandigarh University",
    location: "Mohali, Punjab",
    period: "2018 — 2022",
    cgpa: "8.18 / 10",
    highlights: [
      "Strong foundation in data structures, algorithms, operating systems, and distributed systems.",
      "Active in competitive programming — TCS CodeVita winner and Google Hash Code global ranker.",
      "Led an ML-for-climate team at NASA's Space Apps Challenge as Stellar Local Lead."
    ]
  }
};

export default DATA;
