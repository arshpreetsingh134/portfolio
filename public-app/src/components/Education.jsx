export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="section-label">Education</p>
            <h2 className="section-heading">Academic Background</h2>

            <div className="card mt-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">B.Tech. in Computer Science and Engineering</h3>
                  <p className="text-blue-400 text-sm mt-0.5">Chandigarh University, Mohali, Punjab</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-mono text-slate-500">2018 – 2022</span>
                    <span className="text-xs font-medium text-slate-400">CGPA: <span className="text-slate-200">8.18 / 10</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="section-label">Achievements</p>
            <h2 className="section-heading">Recognition</h2>

            <div className="space-y-3 mt-6">
              {[
                {
                  icon: '🏆',
                  title: 'Winner, TCS CodeVita',
                  desc: 'Inter-college competitive coding contest',
                },
                {
                  icon: '🌍',
                  title: 'Ranked 175th — Google Hash Code',
                  desc: 'Global team-based programming competition',
                },
                {
                  icon: '🚀',
                  title: 'Stellar Local Lead — NASA Space Apps Challenge',
                  desc: 'Addressing climate change through Machine Learning',
                },
                {
                  icon: '⭐',
                  title: 'Fresher of the Year & Award of Applause (2023)',
                  desc: 'HighRadius — recognized for product stability and resolving complex production engineering challenges',
                },
                {
                  icon: '🏅',
                  title: 'Highako of the Quarter (2022)',
                  desc: 'HighRadius internal award for excellence in product understanding and delivery',
                },
              ].map((item) => (
                <div key={item.title} className="card flex items-start gap-3 py-4">
                  <span className="text-lg shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-100">{item.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
