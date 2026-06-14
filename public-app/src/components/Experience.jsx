const experiences = [
  {
    company: 'PostQode',
    role: 'Senior Software Engineer',
    period: 'March 2026 – Present',
    location: 'Hyderabad',
    current: true,
    points: [
      'Designed and developed an LLM-driven automation platform for Australia\'s leading general insurer, orchestrating end-to-end motor-insurance workflows using Python, FastAPI, LangGraph, Camunda BPM, and Next.js — resulting in 80% reduction in Straight-Through Processing (STP) Time.',
      'Leading development of the Agentic Insurance Claims Platform with an in-house Agent Studio and Knowledge Graph, enabling enterprise teams to compose AI agents with tools, skills, and MCP integrations simply by describing use cases and personas.',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Next.js', 'Camunda BPM', 'MCP'],
  },
  {
    company: 'GE Vernova',
    role: 'Software Engineer 2',
    period: 'November 2024 – February 2026',
    location: 'Hyderabad',
    current: false,
    points: [
      'Owned design of core integration components of Proficy Data Hub — an industrial data platform built on Spring Boot microservices and Angular — enabling interoperability across ERP, MES, SCADA, and Historian systems for global manufacturing customers.',
      'Reduced API response time by 96% on the platform\'s most complex endpoints by migrating heavy JPA query logic into optimized PL/pgSQL stored procedures.',
      'Led platform-wide performance testing for 10,000+ concurrent users and automated the JMeter test suite; improved latency end-to-end through caching, database indexing, and payload optimization.',
      'Improved scalability by introducing AWS autoscaling, migrating to stateless session management, serving static assets via Cloudflare CDN, and automating health monitoring with Spring Boot Actuator.',
      'Initiated and led a GenAI PoC for a natural-language MCP server enabling users to perform CRUD operations conversationally.',
    ],
    stack: ['Spring Boot', 'Angular', 'PostgreSQL', 'PL/pgSQL', 'AWS', 'JMeter', 'MCP'],
  },
  {
    company: 'HighRadius Technologies',
    role: 'Software Engineer 1',
    period: 'January 2024 – November 2024',
    location: 'Hyderabad',
    current: false,
    points: [
      'Built an event-driven rules management system using Java, Spring Boot, Kafka, Redis, and React.js to automate dynamic surcharge evaluation across high-volume payment transactions.',
      'Developed Argo CD GitOps pipelines that standardized microservice deployments across Kubernetes clusters.',
      'Automated payments-lifecycle API testing with Karate, increasing functional coverage and reducing regression validation time.',
      'Mentored junior engineers on API design and software engineering best practices including SOLID principles.',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'React.js', 'Kubernetes', 'Argo CD'],
  },
  {
    company: 'HighRadius Technologies',
    role: 'Associate Software Engineer 2',
    period: 'January 2023 – December 2023',
    location: 'Hyderabad',
    current: false,
    points: [
      'Owned end-to-end design and delivery of the Digital Payments Add-on — a secure ERP-to-payment-gateway integration layer using Java, Kafka, MySQL, Apache Camel, and Netflix Eureka — driving a 45% increase in annual product revenue.',
      'Built the Global Account Updater using Spring Batch and React.js to automate card re-tokenization for expiring cards.',
      'Implemented a merchant-facing React.js dashboard for configuring surcharge rules and analyzing transaction trends.',
    ],
    stack: ['Java', 'Spring Batch', 'Kafka', 'Apache Camel', 'MySQL', 'React.js'],
  },
  {
    company: 'HighRadius Technologies',
    role: 'Associate Software Engineer 1',
    period: 'July 2022 – December 2022',
    location: 'Hyderabad',
    current: false,
    points: [
      'Integrated GIACT-based identity verification into the ACH payments flow, strengthening fraud detection and regulatory compliance.',
      'Developed a Spring Boot service that automated merchant configuration cloning, reducing merchant onboarding time by 90%.',
    ],
    stack: ['Java', 'Spring Boot', 'React.js'],
  },
  {
    company: 'HighRadius Technologies',
    role: 'Software Engineering Trainee',
    period: 'August 2021 – June 2022',
    location: 'Hyderabad',
    current: false,
    points: [
      'Contributed to a PCI-DSS-compliant payments gateway for e-commerce using Spring MVC and React.js; implemented secure data interceptor and checkout modules.',
    ],
    stack: ['Spring MVC', 'React.js', 'PCI-DSS'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Experience</p>
        <h2 className="section-heading">Where I've worked</h2>

        <div className="mt-10 space-y-0">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-8 pb-10 last:pb-0">
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full border-2 border-blue-400 bg-[#0d1117] z-10" />

              {/* Vertical line */}
              {i < experiences.length - 1 && (
                <div className="absolute left-[6px] top-4 bottom-0 w-px bg-gradient-to-b from-blue-400/50 to-[#21262d]" />
              )}

              <div className="card ml-4">
                <div className="mb-3">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                    <h3 className="font-semibold text-slate-100 text-base">{exp.role}</h3>
                    <div className="text-xs font-mono text-slate-500">{exp.period}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-blue-400 font-medium text-sm">{exp.company}</span>
                    <span className="text-xs text-slate-600">{exp.location}</span>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-green-500/10 text-green-400 border border-green-500/20">
                        <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="text-blue-400 mt-1.5 shrink-0">›</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
