const projects = [
  {
    title: 'Voice Interface Agent',
    description:
      'Multi-agent system for operating a development environment by voice. A listener agent captures audio, a parser agent transcribes and extracts intent, a coordinator agent routes to specialized agents, and a responder speaks the result.',
    stack: ['Python', 'LangGraph', 'Claude API', 'Multi-agent'],
    github: 'https://github.com/arshpreetsingh134',
    highlight: 'Agentic AI',
  },
  {
    title: 'AI-Enabled B2B Invoice Management System',
    description:
      'Dashboard that predicts invoice settlement dates using a Random Forest regression model trained on real customer payment patterns. Combines predictive ML with a full-stack enterprise application.',
    stack: ['Java', 'Spring Boot', 'Hibernate', 'React.js', 'MySQL', 'Machine Learning'],
    github: null,
    highlight: 'ML + Enterprise',
  },
  {
    title: 'Digital Payments Add-on (HighRadius)',
    description:
      'Secure integration layer connecting external ERP systems to the payment gateway. Event-driven architecture with Apache Camel and Netflix Eureka service discovery. Drove 45% increase in annual product revenue.',
    stack: ['Java', 'Kafka', 'Apache Camel', 'Netflix Eureka', 'MySQL'],
    github: null,
    highlight: '45% Revenue Growth',
  },
  {
    title: 'Proficy Data Hub — MCP Server PoC',
    description:
      'Natural-language interface for GE Vernova\'s Proficy Data Hub. Enables users to perform CRUD operations conversationally instead of navigating complex UI. Built as an MCP server connected to a Claude model.',
    stack: ['MCP', 'Claude API', 'Spring Boot', 'PostgreSQL'],
    github: null,
    highlight: 'GenAI PoC',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Projects</p>
        <h2 className="section-heading">Things I've built</h2>

        <div className="grid sm:grid-cols-2 gap-4 mt-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card group flex flex-col hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {project.highlight}
                </span>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-slate-300 transition-colors"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                )}
              </div>

              <h3 className="text-base font-semibold text-slate-100 mb-2">{project.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
