const highlights = [
  { value: '4+', label: 'Years Experience' },
  { value: '3', label: 'Promotions in 3 yrs' },
  { value: '96%', label: 'API Latency Reduction' },
  { value: '45%', label: 'Revenue Growth' },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label">About</p>
            <h2 className="section-heading">Building systems that scale</h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a full-stack software engineer with 4+ years of experience designing, building, and
                operating large-scale enterprise systems using <span className="text-slate-200">Java, Spring Boot, React, and Angular</span>.
              </p>
              <p>
                I've worked across the payments, manufacturing, and InsurTech domains — at the intersection
                of traditional software engineering and <span className="text-slate-200">Agentic AI</span>. My work spans
                event-driven architectures, industrial IoT data platforms, and AI-driven automation pipelines.
              </p>
              <p>
                Currently at <span className="text-slate-200">PostQode</span>, I'm leading development of an Agentic Insurance Claims
                Platform with an in-house Agent Studio — letting enterprise teams compose AI agents simply
                by describing use cases and personas.
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <a href="#experience" className="btn-primary text-sm">
                View Experience
              </a>
              <a
                href="mailto:arshpreetsingh134@gmail.com"
                className="btn-secondary text-sm"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div key={item.label} className="card text-center glow-blue">
                <div className="text-4xl font-bold text-blue-400 mb-1">{item.value}</div>
                <div className="text-sm text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
