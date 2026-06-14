import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CATEGORIES = ['System Design', 'Backend Engineering', 'Industrial IoT', 'GenAI', 'Frontend', 'DevOps', 'Career']

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export default function BlogEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    tags: '',
    reading_time: 5,
    published: false,
  })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(false)
  const [slugManual, setSlugManual] = useState(false)

  useEffect(() => {
    if (!isEditing) return
    setLoading(true)
    supabase
      .from('blogs')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (data) {
          setForm({
            title: data.title,
            slug: data.slug,
            excerpt: data.excerpt || '',
            content: data.content || '',
            category: data.category || '',
            tags: (data.tags || []).join(', '),
            reading_time: data.reading_time || 5,
            published: data.published,
          })
          setSlugManual(true)
        }
        setLoading(false)
      })
  }, [id, isEditing])

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleTitleChange = (v) => {
    set('title', v)
    if (!slugManual) set('slug', slugify(v))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      content: form.content,
      category: form.category,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      reading_time: Number(form.reading_time),
      published: form.published,
    }

    const { error } = isEditing
      ? await supabase.from('blogs').update(payload).eq('id', id)
      : await supabase.from('blogs').insert(payload)

    if (error) {
      setError(error.message)
    } else {
      navigate('/blogs')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link to="/blogs" className="text-slate-500 hover:text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-xl font-bold text-slate-100">
            {isEditing ? 'Edit Post' : 'New Post'}
          </h1>
        </div>
        <button
          onClick={() => setPreview(!preview)}
          className={`admin-btn-secondary text-xs ${preview ? 'border-blue-500/30 text-blue-400' : ''}`}
        >
          {preview ? 'Edit' : 'Preview'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-5">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-4">
          <div className="admin-card space-y-4">
            <div>
              <label className="admin-label">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="admin-input text-base font-semibold"
                placeholder="Post title..."
                required
              />
            </div>

            <div>
              <label className="admin-label">Slug *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => { setSlugManual(true); set('slug', e.target.value) }}
                  className="admin-input font-mono text-xs"
                  placeholder="url-friendly-slug"
                  required
                />
              </div>
              <p className="text-xs text-slate-700 mt-1 font-mono">
                /blog/<span className="text-blue-500">{form.slug || 'slug'}</span>
              </p>
            </div>

            <div>
              <label className="admin-label">Excerpt</label>
              <textarea
                value={form.excerpt}
                onChange={(e) => set('excerpt', e.target.value)}
                rows={2}
                className="admin-input resize-none"
                placeholder="Brief description shown on the blog listing..."
              />
            </div>
          </div>

          <div className="admin-card">
            <label className="admin-label">Content (Markdown) *</label>
            {preview ? (
              <div className="min-h-[500px] text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-mono bg-[#0d1117] rounded-lg p-4 border border-[#21262d]">
                {form.content || <span className="text-slate-700">Nothing to preview yet...</span>}
              </div>
            ) : (
              <textarea
                value={form.content}
                onChange={(e) => set('content', e.target.value)}
                rows={28}
                className="admin-input font-mono text-xs leading-relaxed resize-y"
                placeholder={`# Post Title\n\nStart writing in Markdown...\n\n## Section\n\nContent here.`}
              />
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="admin-card space-y-4">
            <h2 className="text-xs font-medium text-slate-400 uppercase tracking-wider">Publish</h2>

            <div className="flex items-center justify-between">
              <label className="text-sm text-slate-300">Published</label>
              <button
                type="button"
                onClick={() => set('published', !form.published)}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  form.published ? 'bg-blue-600' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                    form.published ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>

            {error && (
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button type="submit" className="admin-btn-primary w-full justify-center" disabled={saving}>
              {saving ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isEditing ? 'Save Changes' : 'Create Post'}
            </button>
          </div>

          <div className="admin-card space-y-4">
            <h2 className="text-xs font-medium text-slate-400 uppercase tracking-wider">Metadata</h2>

            <div>
              <label className="admin-label">Category</label>
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className="admin-input"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="admin-label">Tags (comma-separated)</label>
              <input
                type="text"
                value={form.tags}
                onChange={(e) => set('tags', e.target.value)}
                className="admin-input"
                placeholder="kafka, spring-boot, system-design"
              />
            </div>

            <div>
              <label className="admin-label">Reading Time (minutes)</label>
              <input
                type="number"
                min={1}
                max={60}
                value={form.reading_time}
                onChange={(e) => set('reading_time', e.target.value)}
                className="admin-input"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
