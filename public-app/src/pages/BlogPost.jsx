import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { supabase } from '../lib/supabase'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          setNotFound(true)
        } else {
          setPost(data)
        }
        setLoading(false)
      })
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl font-bold text-slate-700 mb-4">404</div>
        <p className="text-slate-400 mb-6">Post not found.</p>
        <Link to="/#blog" className="btn-secondary">
          ← Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <article className="min-h-screen px-4 sm:px-6 py-24">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          to="/#blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All posts
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            {post.category && (
              <span className="text-xs font-mono px-2 py-0.5 rounded border bg-blue-500/10 text-blue-400 border-blue-500/20">
                {post.category}
              </span>
            )}
            <span className="text-xs font-mono text-slate-600">{post.reading_time} min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 leading-tight mb-4">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-lg text-slate-400 leading-relaxed border-l-2 border-blue-500/30 pl-4">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-4 mt-6 pt-6 border-t border-[#21262d]">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-400">
              A
            </div>
            <div>
              <div className="text-sm font-medium text-slate-200">Arshpreet Singh Bhatia</div>
              <div className="text-xs text-slate-600">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-invert prose-sm sm:prose-base max-w-none prose-headings:font-bold prose-headings:text-slate-100 prose-p:text-slate-300 prose-a:text-blue-400 prose-code:text-blue-300 prose-code:bg-slate-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-pre:bg-[#161b22] prose-pre:border prose-pre:border-[#21262d] prose-blockquote:border-l-blue-500 prose-blockquote:text-slate-400 prose-strong:text-slate-100 prose-table:text-sm prose-th:text-slate-300 prose-td:text-slate-400">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#21262d]">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Back */}
        <div className="mt-10">
          <Link to="/#blog" className="btn-secondary">
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}
