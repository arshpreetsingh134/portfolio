import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [stats, setStats] = useState({ blogs: 0, published: 0, resources: 0, drafts: 0 })

  useEffect(() => {
    Promise.all([
      supabase.from('blogs').select('published', { count: 'exact' }),
      supabase.from('blogs').select('id', { count: 'exact' }).eq('published', true),
      supabase.from('resources').select('id', { count: 'exact' }).eq('published', true),
    ]).then(([{ count: total }, { count: published }, { count: resources }]) => {
      setStats({
        blogs: total || 0,
        published: published || 0,
        drafts: (total || 0) - (published || 0),
        resources: resources || 0,
      })
    })
  }, [])

  const cards = [
    { label: 'Total Posts', value: stats.blogs, color: 'text-blue-400' },
    { label: 'Published', value: stats.published, color: 'text-green-400' },
    { label: 'Drafts', value: stats.drafts, color: 'text-yellow-400' },
    { label: 'Resources', value: stats.resources, color: 'text-purple-400' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-100">Dashboard</h1>
        <Link to="/blogs/new" className="admin-btn-primary text-xs">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="admin-card">
            <div className={`text-3xl font-bold mb-1 ${card.color}`}>{card.value}</div>
            <div className="text-xs text-slate-500">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="admin-card">
          <h2 className="text-sm font-semibold text-slate-200 mb-3">Quick Actions</h2>
          <div className="space-y-2">
            <Link to="/blogs/new" className="flex items-center gap-2.5 p-3 rounded-lg bg-[#0d1117] hover:bg-blue-500/5 border border-[#21262d] hover:border-blue-500/20 transition-colors group">
              <div className="w-7 h-7 rounded-md bg-blue-500/10 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-slate-200 group-hover:text-blue-400 transition-colors">Write new post</div>
                <div className="text-xs text-slate-600">Create a blog article</div>
              </div>
            </Link>
            <Link to="/resources" className="flex items-center gap-2.5 p-3 rounded-lg bg-[#0d1117] hover:bg-purple-500/5 border border-[#21262d] hover:border-purple-500/20 transition-colors group">
              <div className="w-7 h-7 rounded-md bg-purple-500/10 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.1-1.1" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-slate-200 group-hover:text-purple-400 transition-colors">Add resource</div>
                <div className="text-xs text-slate-600">Share a link, PDF, or video</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="admin-card">
          <h2 className="text-sm font-semibold text-slate-200 mb-3">Publishing Guide</h2>
          <div className="space-y-2 text-xs text-slate-500">
            <div className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">1.</span>
              <span>Write your post with <strong className="text-slate-400">Markdown</strong> — headings, code blocks, tables all work</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">2.</span>
              <span>Set the <strong className="text-slate-400">slug</strong> (URL path) — e.g. <code className="font-mono text-blue-300">my-post-title</code></span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">3.</span>
              <span>Toggle <strong className="text-slate-400">Published</strong> to make it live on the public site immediately</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">4.</span>
              <span>The public site reads directly from Supabase — no rebuild required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
