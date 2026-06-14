import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function BlogList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPosts = () => {
    supabase
      .from('blogs')
      .select('id, title, slug, category, published, reading_time, created_at, updated_at')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setPosts(data)
        setLoading(false)
      })
  }

  useEffect(() => { fetchPosts() }, [])

  const togglePublished = async (post) => {
    await supabase.from('blogs').update({ published: !post.published }).eq('id', post.id)
    fetchPosts()
  }

  const deletePost = async (id) => {
    if (!confirm('Delete this post? This cannot be undone.')) return
    await supabase.from('blogs').delete().eq('id', id)
    fetchPosts()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-100">Blog Posts</h1>
        <Link to="/blogs/new" className="admin-btn-primary text-xs">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </Link>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="admin-card animate-pulse h-16" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="admin-card text-center py-12 text-slate-500 text-sm">
          No posts yet.{' '}
          <Link to="/blogs/new" className="text-blue-400 hover:underline">Write your first post →</Link>
        </div>
      ) : (
        <div className="admin-card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#21262d]">
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Title</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 hidden lg:table-cell">Updated</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-[#21262d] last:border-0 hover:bg-white/2">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-200 truncate max-w-xs">{post.title}</div>
                    <div className="text-xs text-slate-600 font-mono mt-0.5">/{post.slug}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs text-slate-500">{post.category || '—'}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs text-slate-600 font-mono">
                      {new Date(post.updated_at).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => togglePublished(post)}
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border transition-colors ${
                        post.published
                          ? 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20'
                          : 'bg-slate-500/10 text-slate-500 border-slate-500/20 hover:bg-slate-500/20'
                      }`}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        to={`/blogs/${post.id}/edit`}
                        className="text-xs text-slate-500 hover:text-blue-400 transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deletePost(post.id)}
                        className="text-xs text-slate-600 hover:text-red-400 transition-colors"
                      >
                        Delete
                      </button>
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
