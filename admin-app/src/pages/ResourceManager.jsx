import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const RESOURCE_TYPES = ['link', 'pdf', 'video', 'article']
const CATEGORIES = ['System Design', 'Backend Engineering', 'Industrial IoT', 'GenAI', 'Frontend', 'DevOps', 'Cloud & DevOps', 'Books']

const empty = { title: '', description: '', type: 'link', url: '', category: '', published: true }

export default function ResourceManager() {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  const fetchResources = () => {
    supabase
      .from('resources')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setResources(data)
        setLoading(false)
      })
  }

  useEffect(() => { fetchResources() }, [])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const openNew = () => { setForm(empty); setEditingId(null); setError(''); setShowForm(true) }
  const openEdit = (r) => {
    setForm({ title: r.title, description: r.description || '', type: r.type, url: r.url, category: r.category || '', published: r.published })
    setEditingId(r.id)
    setError('')
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = { ...form }
    const { error } = editingId
      ? await supabase.from('resources').update(payload).eq('id', editingId)
      : await supabase.from('resources').insert(payload)

    if (error) {
      setError(error.message)
    } else {
      setShowForm(false)
      fetchResources()
    }
    setSaving(false)
  }

  const togglePublished = async (resource) => {
    await supabase.from('resources').update({ published: !resource.published }).eq('id', resource.id)
    fetchResources()
  }

  const deleteResource = async (id) => {
    if (!confirm('Delete this resource?')) return
    await supabase.from('resources').delete().eq('id', id)
    fetchResources()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-100">Resources</h1>
        <button onClick={openNew} className="admin-btn-primary text-xs">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Resource
        </button>
      </div>

      {/* Form panel */}
      {showForm && (
        <div className="admin-card mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-200">{editingId ? 'Edit Resource' : 'New Resource'}</h2>
            <button onClick={() => setShowForm(false)} className="text-slate-600 hover:text-slate-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="admin-label">Title *</label>
              <input value={form.title} onChange={(e) => set('title', e.target.value)} className="admin-input" placeholder="Resource title" required />
            </div>

            <div className="sm:col-span-2">
              <label className="admin-label">URL *</label>
              <input value={form.url} onChange={(e) => set('url', e.target.value)} className="admin-input font-mono text-xs" placeholder="https://..." required />
            </div>

            <div>
              <label className="admin-label">Type</label>
              <select value={form.type} onChange={(e) => set('type', e.target.value)} className="admin-input">
                {RESOURCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="admin-label">Category</label>
              <select value={form.category} onChange={(e) => set('category', e.target.value)} className="admin-input">
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="admin-label">Description</label>
              <textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={2} className="admin-input resize-none" placeholder="Brief description..." />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => set('published', !form.published)}
                className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${form.published ? 'bg-blue-600' : 'bg-slate-700'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${form.published ? 'translate-x-4' : ''}`} />
              </button>
              <span className="text-sm text-slate-400">Published</span>
            </div>

            <div className="flex items-end justify-end gap-2">
              {error && <span className="text-xs text-red-400 mr-auto">{error}</span>}
              <button type="button" onClick={() => setShowForm(false)} className="admin-btn-secondary text-xs">Cancel</button>
              <button type="submit" className="admin-btn-primary text-xs" disabled={saving}>
                {saving ? <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : editingId ? 'Save' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="admin-card animate-pulse h-14" />)}
        </div>
      ) : resources.length === 0 ? (
        <div className="admin-card text-center py-12 text-slate-500 text-sm">
          No resources yet. <button onClick={openNew} className="text-blue-400 hover:underline">Add your first →</button>
        </div>
      ) : (
        <div className="admin-card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#21262d]">
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Title</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 hidden md:table-cell">Type</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 hidden lg:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r.id} className="border-b border-[#21262d] last:border-0 hover:bg-white/2">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-200 truncate max-w-xs">{r.title}</div>
                    <div className="text-xs text-slate-700 font-mono truncate max-w-xs mt-0.5">{r.url}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs text-slate-500 capitalize">{r.type}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs text-slate-500">{r.category || '—'}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => togglePublished(r)}
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border transition-colors ${
                        r.published
                          ? 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20'
                          : 'bg-slate-500/10 text-slate-500 border-slate-500/20 hover:bg-slate-500/20'
                      }`}
                    >
                      {r.published ? 'Live' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => openEdit(r)} className="text-xs text-slate-500 hover:text-blue-400 transition-colors">Edit</button>
                      <button onClick={() => deleteResource(r.id)} className="text-xs text-slate-600 hover:text-red-400 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
