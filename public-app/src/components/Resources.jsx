import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const typeIcons = {
  pdf: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  link: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  video: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  article: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
}

const typeColors = {
  pdf: 'text-red-400 bg-red-500/10',
  link: 'text-blue-400 bg-blue-500/10',
  video: 'text-purple-400 bg-purple-500/10',
  article: 'text-green-400 bg-green-500/10',
}

export default function Resources() {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    supabase
      .from('resources')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setResources(data)
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(resources.map((r) => r.category).filter(Boolean))]
  const filtered =
    activeCategory === 'All' ? resources : resources.filter((r) => r.category === activeCategory)

  return (
    <section id="resources" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Resources</p>
        <h2 className="section-heading">Curated reading list</h2>
        <p className="text-slate-400 text-sm mb-8 max-w-xl">
          Books, specifications, documentation, and articles I recommend for engineers working in the domains I care about.
        </p>

        {/* Category filter */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#161b22] text-slate-400 border border-[#21262d] hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-slate-700 rounded w-3/4 mb-3" />
                <div className="h-3 bg-slate-800 rounded w-full mb-1.5" />
                <div className="h-3 bg-slate-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="card text-center py-12 text-slate-500 text-sm">
            No resources yet. Add some from the admin panel.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex flex-col hover:border-blue-500/30 transition-colors group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-1.5 rounded-md shrink-0 ${typeColors[resource.type] || 'text-slate-400 bg-slate-500/10'}`}>
                    {typeIcons[resource.type] || typeIcons.link}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-100 leading-snug group-hover:text-blue-400 transition-colors">
                      {resource.title}
                    </h3>
                    {resource.category && (
                      <span className="text-xs text-slate-600 font-mono">{resource.category}</span>
                    )}
                  </div>
                  <svg className="w-3.5 h-3.5 text-slate-700 group-hover:text-slate-500 transition-colors shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                {resource.description && (
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {resource.description}
                  </p>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
