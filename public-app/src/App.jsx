import React, { useState, useEffect, useCallback } from 'react';
import { Nav, CommandPalette, useTheme, TABS } from './Nav.jsx';
import { Hero, About, Experience, Systems } from './SectionsA.jsx';
import { Projects, Skills, Timeline, Achievements, Education, Contact, Footer } from './SectionsB.jsx';
import { Blog, Article, Notes } from './BlogComponents.jsx';
import { Reveal } from './Primitives.jsx';
import { Icon } from './icons.jsx';
import { BLOG } from './content-blog.js';
import { useTweaks, TweaksPanel, TweakSection, TweakToggle, TweakRadio, TweakColor } from './TweaksPanel.jsx';

const TWEAK_DEFAULTS = {
  skillLayout: 'Cards',
  skillLogos: true,
  skillMono: false,
  skillCols: 3,
  accent: '#3B82F6',
};

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return r + ', ' + g + ', ' + b;
}
function lightenHex(hex) {
  const amt = 28;
  const r = Math.min(255, parseInt(hex.slice(1,3),16) + amt);
  const g = Math.min(255, parseInt(hex.slice(3,5),16) + amt);
  const b = Math.min(255, parseInt(hex.slice(5,7),16) + amt);
  return '#' + [r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function applyAccent(hex) {
  if (!hex || hex.length < 7) return;
  const root = document.documentElement;
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--accent-rgb', hexToRgb(hex));
  root.style.setProperty('--accent-soft', 'rgba(' + hexToRgb(hex) + ', 0.12)');
  root.style.setProperty('--accent-hover', lightenHex(hex));
}

function parseHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/');
  if (parts[0] === 'blog' && parts[1]) return { tab: 'blog', post: parts[1] };
  const valid = TABS.map((t) => t.id);
  return { tab: valid.includes(parts[0]) ? parts[0] : 'home', post: null };
}

function CTABand({ go }) {
  return (
    <Reveal>
      <div className="container" style={{ paddingTop: '80px' }}>
        <div className="card" style={{
          padding: 'clamp(32px,5vw,60px)',
          textAlign: 'center',
          background: 'linear-gradient(160deg, var(--surface), var(--surface-2))',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div className="app-glow" style={{ position: 'absolute', top: '-380px', opacity: 0.7 }} />
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Let's talk</span>
          <h2 className="h-sec" style={{ marginTop: '16px', marginBottom: '14px' }}>
            Building something that needs to scale?
          </h2>
          <p className="lede" style={{ marginInline: 'auto', marginBottom: '28px' }}>
            I'm open to senior &amp; staff-level roles and collaborations in distributed systems and Agentic AI.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => go('contact')}>
              Get in touch <Icon.arrowRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => go('projects')}>
              See projects
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function App() {
  const [route, setRoute]   = useState(parseHash);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mode, setMode]     = useTheme();
  const [t, setTweak]       = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => { applyAccent(t.accent); }, [t.accent]);

  const go = useCallback((tab) => {
    location.hash = '/' + tab;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCmdOpen(false);
  }, []);

  const openPost = useCallback((id) => {
    location.hash = '/blog/' + id;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCmdOpen(false);
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const { tab, post } = route;
  const postObj = post && BLOG.find((p) => p.id === post);

  let page;
  if (tab === 'blog' && postObj) {
    page = <Article post={postObj} back={() => go('blog')} />;
  } else {
    switch (tab) {
      case 'home':
        page = (
          <div className="page" style={{ paddingBottom: '40px' }}>
            <Hero go={go} />
            <About />
            <Skills t={t} />
            <CTABand go={go} />
          </div>
        );
        break;
      case 'experience':
        page = (
          <div className="page">
            <Experience />
            <Achievements />
            <Education />
          </div>
        );
        break;
      case 'systems':
        page = <div className="page"><Systems /></div>;
        break;
      case 'projects':
        page = <div className="page"><Projects /></div>;
        break;
      case 'timeline':
        page = <div className="page"><Timeline /></div>;
        break;
      case 'contact':
        page = <div className="page"><Contact /></div>;
        break;
      case 'notes':
        page = <Notes />;
        break;
      case 'blog':
      default:
        page = <Blog openPost={openPost} />;
        break;
    }
  }

  const showFooter = !(tab === 'blog' && postObj);

  return (
    <>
      <Nav tab={tab} go={go} openCmd={() => setCmdOpen(true)} mode={mode} setMode={setMode} />
      <div className="page-key" key={tab + (post || '')}>
        {page}
        {showFooter && <Footer go={go} />}
      </div>
      <CommandPalette open={cmdOpen} close={() => setCmdOpen(false)} go={go} openPost={openPost} />
      <TweaksPanel>
        <TweakSection label="Skills & Stack" />
        <TweakRadio
          label="Layout" value={t.skillLayout}
          options={['Cards', 'Logo wall', 'List']}
          onChange={v => setTweak('skillLayout', v)}
        />
        <TweakToggle
          label="Show tech logos" value={t.skillLogos}
          onChange={v => setTweak('skillLogos', v)}
        />
        <TweakRadio
          label="Logo style" value={t.skillMono ? 'Mono' : 'Brand'}
          options={['Brand', 'Mono']}
          onChange={v => setTweak('skillMono', v === 'Mono')}
        />
        <TweakRadio
          label="Columns" value={String(t.skillCols)}
          options={['2', '3', '4']}
          onChange={v => setTweak('skillCols', Number(v))}
        />
        <TweakSection label="Theme" />
        <TweakColor
          label="Accent colour" value={t.accent}
          options={['#3B82F6', '#7C3AED', '#10B981', '#F97316', '#F43F5E']}
          onChange={v => setTweak('accent', v)}
        />
      </TweaksPanel>
    </>
  );
}
