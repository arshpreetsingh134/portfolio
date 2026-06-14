const skillGroups = [
  {
    category: 'Languages',
    skills: ['Java (8–17)', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Backend',
    skills: ['Spring Boot', 'Spring MVC', 'Spring Batch', 'Hibernate/JPA', 'FastAPI', 'Apache Camel', 'Netflix Eureka'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'Redux', 'Angular', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Databases & Caching',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    category: 'Messaging',
    skills: ['Apache Kafka'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3, RDS, EKS)', 'Docker', 'Kubernetes', 'Jenkins', 'Argo CD', 'GitOps'],
  },
  {
    category: 'Testing',
    skills: ['JUnit', 'Mockito', 'Karate', 'Karma/Jasmine', 'JMeter'],
  },
  {
    category: 'GenAI',
    skills: ['LLM APIs', 'Agentic AI', 'RAG', 'Fine-Tuning', 'MCP', 'LangGraph'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Technical Skills</p>
        <h2 className="section-heading">What I work with</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {skillGroups.map((group) => (
            <div key={group.category} className="card">
              <h3 className="text-xs font-mono font-medium text-slate-500 uppercase tracking-wider mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
