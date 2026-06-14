import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function CategoryBadge({ category }) {
  const colors = {
    'System Design': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Industrial IoT': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Backend Engineering': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    'GenAI': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  }
  const cls = colors[category] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'
  return (
    <span className={`inline-flex text-xs font-mono font-medium px-2 py-0.5 rounded border ${cls}`}>
      {category}
    </span>
  )
}

export default function Blogs() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('blogs')
      .select('id, title, slug, excerpt, category, tags, reading_time, created_at')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setPosts(data)
        setLoading(false)
      })
  }, [])

  return (
    <section id="blog" className="py-24 px-4 sm:px-6 border-t border-[#21262d]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Writing</p>
        <h2 className="section-heading">Technical deep-dives</h2>
        <p className="text-slate-400 text-sm mb-10 max-w-xl">
          Architecture discussions, system design case studies, and engineering lessons from payments, industrial IoT, and AI.
        </p>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-3 bg-slate-700 rounded w-1/3 mb-3" />
                <div className="h-5 bg-slate-700 rounded w-full mb-2" />
                <div className="h-5 bg-slate-700 rounded w-3/4 mb-4" />
                <div className="h-3 bg-slate-800 rounded w-full mb-1.5" />
                <div className="h-3 bg-slate-800 rounded w-5/6" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="card text-center py-12 text-slate-500 text-sm">
            No posts yet. Connect Supabase to start publishing.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="card flex flex-col hover:border-blue-500/30 transition-colors group"
              >
                <div className="flex items-center justify-between mb-3">
                  <CategoryBadge category={post.category} />
                  <span className="text-xs text-slate-600 font-mono">{post.reading_time} min</span>
                </div>

                <h3 className="text-sm font-semibold text-slate-100 leading-snug mb-2 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed flex-1 line-clamp-3">
                  {post.excerpt}
                </p>

                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs text-slate-600 font-mono">#{tag}</span>
                    ))}
                  </div>
                )}

                <div className="mt-3 text-xs text-slate-600">
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
