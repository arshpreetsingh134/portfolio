import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './icons.jsx';
import { BLOG } from './content-blog.js';
import DATA from './data.js';

export const TABS = [
  { id: 'home',       label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'systems',    label: 'Systems' },
  { id: 'projects',   label: 'Projects' },
  { id: 'blog',       label: 'Blog' },
  { id: 'notes',      label: 'Notes' },
  { id: 'timeline',   label: 'Timeline' },
  { id: 'contact',    label: 'Contact' },
];

export function useTheme() {
  const [mode, setMode] = useState(() => localStorage.getItem('asb-theme') || 'system');
  useEffect(() => {
    const apply = () => {
      const sys = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      const t = mode === 'system' ? sys : mode;
      document.documentElement.setAttribute('data-theme', t);
    };
    apply();
    localStorage.setItem('asb-theme', mode);
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onCh = () => mode === 'system' && apply();
    mq.addEventListener('change', onCh);
    return () => mq.removeEventListener('change', onCh);
  }, [mode]);
  return [mode, setMode];
}

function ThemeToggle({ mode, setMode }) {
  const order = ['system', 'light', 'dark'];
  const icons = { system: Icon.monitor, light: Icon.sun, dark: Icon.moon };
  const next = () => setMode(order[(order.indexOf(mode) + 1) % order.length]);
  const Ic = icons[mode];
  return (
    <button className="icon-btn" onClick={next} title={`Theme: ${mode}`} aria-label="Toggle theme">
      <Ic size={17} />
    </button>
  );
}

export function Nav({ tab, go, openCmd, mode, setMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setMenu(false); }, [tab]);
  const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform);

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <div className="brand" onClick={() => go('home')}>
            <div className="brand-dev mono">arshpreet<span>.dev</span></div>
          </div>
          <div className="nav-tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`nav-tab ${tab === t.id ? 'active' : ''}`}
                onClick={() => go(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="nav-right">
            <button className="cmd-trigger" onClick={openCmd}>
              <Icon.search size={15} />
              <span className="cmd-label">Search</span>
              <span className="kbd">{isMac ? '⌘K' : 'Ctrl K'}</span>
            </button>
            <ThemeToggle mode={mode} setMode={setMode} />
            <button className="icon-btn nav-burger" onClick={() => setMenu(!menu)} aria-label="Menu">
              {menu ? <Icon.x size={18} /> : <Icon.list size={18} />}
            </button>
          </div>
        </div>
      </nav>
      {menu && (
        <div className="mobile-sheet">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`nav-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => go(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function navIcon(id) {
  const m = {
    home: Icon.home, experience: Icon.briefcase, systems: Icon.layers,
    projects: Icon.code, blog: Icon.file, notes: Icon.msg,
    timeline: Icon.trending, contact: Icon.mail
  };
  return m[id] || Icon.arrowRight;
}

export function CommandPalette({ open, close, go, openPost }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    }
  }, [open]);

  const navCmds = TABS.map((t) => ({ kind: 'Go to', label: t.label, sub: 'Navigate', ic: navIcon(t.id), run: () => go(t.id) }));
  const postCmds = (BLOG || []).map((p) => ({ kind: 'Post', label: p.title, sub: p.category, ic: Icon.file, run: () => openPost(p.id) }));
  const sysCmds = (DATA.systems || []).map((s) => ({ kind: 'System', label: s.name, sub: s.org, ic: Icon.layers, run: () => go('systems') }));
  const actionCmds = [
    { kind: 'Action', label: 'Email Arshpreet', sub: DATA.profile.email, ic: Icon.mail, run: () => { window.location.href = 'mailto:' + DATA.profile.email; } },
    { kind: 'Action', label: 'Open GitHub', sub: 'github.com', ic: Icon.github, run: () => window.open(DATA.profile.links.github, '_blank') },
    { kind: 'Action', label: 'Open LinkedIn', sub: 'linkedin.com', ic: Icon.linkedin, run: () => window.open(DATA.profile.links.linkedin, '_blank') },
  ];
  const all = [...navCmds, ...actionCmds, ...sysCmds, ...postCmds];
  const filtered = q.trim() === '' ? all : all.filter((c) => (c.label + c.sub + c.kind).toLowerCase().includes(q.toLowerCase()));

  const groups = {};
  filtered.forEach((c) => { (groups[c.kind] = groups[c.kind] || []).push(c); });
  const flat = [];
  Object.entries(groups).forEach(([, items]) => items.forEach((it) => flat.push(it)));

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, flat.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
      else if (e.key === 'Enter') { e.preventDefault(); flat[sel] && (flat[sel].run(), close()); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, flat, sel, close]);

  useEffect(() => { setSel(0); }, [q]);

  if (!open) return null;

  let idx = -1;
  return (
    <div className="cmdk-overlay" onClick={close}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input">
          <Icon.search size={19} />
          <input
            ref={inputRef}
            placeholder="Search sections, posts, systems, actions…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <span className="cmdk-esc">ESC</span>
        </div>
        <div className="cmdk-list">
          {flat.length === 0 && <div className="cmdk-empty">No results for "{q}"</div>}
          {Object.entries(groups).map(([g, items]) => (
            <div key={g}>
              <div className="cmdk-group-h">{g}</div>
              {items.map((c) => {
                idx++;
                const myIdx = idx;
                const Ic = c.ic;
                return (
                  <div
                    key={g + myIdx}
                    className={`cmdk-item ${sel === myIdx ? 'sel' : ''}`}
                    onMouseEnter={() => setSel(myIdx)}
                    onClick={() => { c.run(); close(); }}
                  >
                    <div className="ci-ic"><Ic size={16} /></div>
                    <div className="ci-text">
                      <div className="ci-label">{c.label}</div>
                      <div className="ci-sub">{c.sub}</div>
                    </div>
                    <div className="ci-kind mono">{c.kind}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="cmdk-foot">
          <span className="kc"><b>↑</b><b>↓</b>navigate</span>
          <span className="kc"><b>↵</b>select</span>
          <span className="kc"><b>esc</b>close</span>
        </div>
      </div>
    </div>
  );
}
