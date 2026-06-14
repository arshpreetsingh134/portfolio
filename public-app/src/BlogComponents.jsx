import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './icons.jsx';
import { BLOG, NOTES } from './content-blog.js';
import { Reveal, SectionHead, Chip, fmtDate, relTime } from './Primitives.jsx';

function highlight(code, lang) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = esc(code);
  const kw = lang === 'sql'
    ? /\b(CREATE|FUNCTION|RETURNS|TABLE|SELECT|FROM|JOIN|ON|WHERE|AND|GROUP BY|LANGUAGE|STABLE|avg|now|interval)\b/g
    : /\b(String|if|return|new|void|public|private|final|class|import|for|log|boolean)\b/g;
  out = out.replace(/(\/\/[^\n]*)/g, '<span class="tok-com">$1</span>');
  out = out.replace(/(--[^\n]*)/g, '<span class="tok-com">$1</span>');
  out = out.replace(/(&quot;|&#39;|")(.*?)(\1)/g, (m) => '<span class="tok-str">' + m + '</span>');
  out = out.replace(/('[^']*')/g, '<span class="tok-str">$1</span>');
  out = out.replace(kw, '<span class="tok-key">$1</span>');
  out = out.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  return out;
}

const slug = (s) => s.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');

/* ---------- ARTICLE ---------- */
export function Article({ post, back }) {
  const headings = post.body.filter((b) => b.t === 'h').map((b) => ({ id: slug(b.c), text: b.c }));
  const [active, setActive] = useState(headings[0] && headings[0].id);

  useEffect(() => {
    const onScroll = () => {
      let cur = headings[0] && headings[0].id;
      for (const hd of headings) {
        const el = document.getElementById(hd.id);
        if (el && el.getBoundingClientRect().top < 140) cur = hd.id;
      }
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [post.id]);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
  };

  return (
    <div className="page">
      <div className="container article fadeup">
        <button className="article-back" onClick={back}>
          <Icon.arrowRight size={15} style={{ transform: 'rotate(180deg)' }} />
          All writing
        </button>
        <div className="article-head">
          <span className="chip chip-accent mono">{post.category}</span>
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span>{fmtDate(post.date)}</span>
            <span className="dot-sep" />
            <span><Icon.clock size={13} style={{ verticalAlign: '-2px', marginRight: '5px' }} />{post.read} min read</span>
            <span className="dot-sep" />
            <span>Arshpreet Singh Bhatia</span>
          </div>
        </div>
        <div className="article-layout">
          <div className="prose">
            {post.body.map((b, i) => {
              if (b.t === 'p') return <p key={i}>{b.c}</p>;
              if (b.t === 'h') return <h3 key={i} id={slug(b.c)}>{b.c}</h3>;
              if (b.t === 'code') return (
                <pre key={i}>
                  <span className="lang">{b.lang}</span>
                  <code dangerouslySetInnerHTML={{ __html: highlight(b.c, b.lang) }} />
                </pre>
              );
              return null;
            })}
            <div className="hr" style={{ margin: '30px 0 22px' }} />
            <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
              {post.tags.map((t, i) => <Chip key={i}>#{t}</Chip>)}
            </div>
          </div>
          {headings.length > 0 && (
            <aside className="toc">
              <div className="toc-h">On this page</div>
              {headings.map((hd) => (
                <a key={hd.id} className={active === hd.id ? 'active' : ''} onClick={() => jump(hd.id)}>
                  {hd.text}
                </a>
              ))}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- BLOG LISTING ---------- */
export function Blog({ openPost }) {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const cats = ['All', ...Array.from(new Set(BLOG.map((p) => p.category)))];
  const filtered = BLOG.filter((p) =>
    (cat === 'All' || p.category === cat) &&
    (q === '' || (p.title + p.excerpt + p.tags.join(' ')).toLowerCase().includes(q.toLowerCase()))
  );
  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <div className="page">
      <div className="container">
        <SectionHead
          eyebrow="Technical Blog"
          title="Engineering journal."
          lede="Notes on distributed systems, the JVM, and building Agentic AI — written to clarify my own thinking, shared in case it clarifies yours."
        />
        <div className="blog-toolbar">
          <div className="blog-search">
            <Icon.search size={17} />
            <input placeholder="Search posts…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="cat-filter" style={{ marginBottom: '30px' }}>
          {cats.map((c) => (
            <button key={c} className={`cat-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        {filtered.length === 0 && <div className="cmdk-empty">No posts match — try a different search.</div>}
        {featured.length > 0 && q === '' && cat === 'All' && (
          <div className="blog-feature">
            {featured.map((p) => (
              <Reveal key={p.id}>
                <button className="card card-hover blog-card feat" onClick={() => openPost(p.id)}>
                  <div className="bc-cat"><span className="chip chip-accent mono">{p.category}</span></div>
                  <div className="bc-title">{p.title}</div>
                  <div className="bc-ex">{p.excerpt}</div>
                  <div className="bc-meta">
                    <span className="d">{fmtDate(p.date)}</span>
                    <span className="d"><Icon.clock size={12} />{p.read} min</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
        <div className="blog-list">
          {(q === '' && cat === 'All' ? rest : filtered).map((p) => (
            <div key={p.id} className="blog-row" onClick={() => openPost(p.id)}>
              <div className="br-date">{fmtDate(p.date)}</div>
              <div>
                <div className="br-title">{p.title}</div>
                <div className="br-ex">{p.excerpt}</div>
                <div className="br-tags">{p.tags.map((t, i) => <Chip key={i}>{t}</Chip>)}</div>
              </div>
              <div className="br-read mono">{p.read} min</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- NOTES ---------- */
function Note({ note }) {
  const [likes, setLikes] = useState(note.likes);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const share = () => {
    navigator.clipboard && navigator.clipboard.writeText(note.text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="note">
      <div className="note-ava"><img src="/profile.png" alt="Arshpreet" /></div>
      <div className="note-main">
        <div className="note-top">
          <span className="note-name">Arshpreet Singh Bhatia</span>
          <span className="note-handle mono">@arshpreet</span>
          <span className="note-time mono">· {relTime(note.date)}</span>
        </div>
        <div className="note-text">{note.text}</div>
        <div className="note-tags">{note.tags.map((t, i) => <span key={i} className="note-tag">#{t}</span>)}</div>
        <div className="note-actions">
          <button
            className={`note-act ${liked ? 'liked' : ''}`}
            onClick={() => { setLiked(!liked); setLikes(likes + (liked ? -1 : 1)); }}
          >
            <Icon.heart size={15} /> {likes}
          </button>
          <button className={`note-act ${copied ? 'copied' : ''}`} onClick={share}>
            {copied ? <Icon.check size={15} /> : <Icon.share size={15} />}
            {copied ? 'Copied' : 'Share'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Notes() {
  const MAX = 250;
  const [text, setText] = useState('');
  const [notes, setNotes] = useState(NOTES);
  const left = MAX - text.length;
  const post = () => {
    if (!text.trim() || left < 0) return;
    const n = { id: 'u' + Date.now(), date: new Date().toISOString(), tags: [], likes: 0, text: text.trim() };
    setNotes([n, ...notes]);
    setText('');
  };
  return (
    <div className="page">
      <div className="container">
        <SectionHead
          eyebrow="Engineering Notes"
          title="Short thoughts, lessons, and updates."
          lede="A running feed of engineering insights — 250 characters at a time. Quicker than a blog post, longer-lived than a tweet."
        />
        <div className="notes-wrap">
          <div className="card" style={{ marginBottom: '8px' }}>
            <div className="note-compose">
              <div className="note-ava"><img src="/profile.png" alt="Arshpreet" /></div>
              <div className="nc-body">
                <textarea
                  rows={2}
                  placeholder="Share a quick engineering thought…"
                  value={text}
                  maxLength={MAX + 40}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="nc-foot">
                  <span className={`nc-count mono${left < 0 ? ' over' : left < 30 ? ' warn' : ''}`}>{left} left</span>
                  <button
                    className="btn btn-primary"
                    style={{ padding: '8px 16px', opacity: (!text.trim() || left < 0) ? 0.5 : 1 }}
                    onClick={post}
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            {notes.map((n) => <Note key={n.id} note={n} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
