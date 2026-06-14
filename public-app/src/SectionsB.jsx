import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './icons.jsx';
import DATA from './data.js';
import { TECH, WALL_LABEL, techLogoURL } from './logos.js';
import { Reveal, SectionHead, Chip, equalizeGrid } from './Primitives.jsx';

const skillIcons = {
  'Languages': Icon.code,
  'Backend': Icon.server,
  'Frontend': Icon.layers,
  'Data & Caching': Icon.database,
  'Messaging': Icon.zap,
  'Cloud & DevOps': Icon.cloud,
  'GenAI': Icon.sparkle,
  'Testing': Icon.check,
  'Core CS': Icon.cpu,
};

/* ---------- PROJECTS ---------- */
function ProjectCard({ p, idx }) {
  return (
    <Reveal delay={idx * 70}>
      <div className="card card-hover proj-card">
        <div className="proj-head">
          <div>
            <div className="proj-type mono">{p.type}</div>
            <h3 className="proj-name">{p.name}</h3>
          </div>
          {p.featured && <span className="chip chip-accent" style={{ fontSize: '10.5px' }}>Featured</span>}
        </div>
        <p className="proj-desc">{p.desc}</p>
        <div className="proj-metrics">
          {p.metrics.map((m, i) => (
            <div key={i}>
              <div className="v mono">{m.v}</div>
              <div className="l">{m.l}</div>
            </div>
          ))}
        </div>
        <div className="proj-foot">
          <div className="proj-stack">
            {p.stack.map((s, i) => <Chip key={i}>{s}</Chip>)}
          </div>
          <div className="proj-links">
            <a className="proj-icon-link" href={p.github} target="_blank" rel="noreferrer" title="GitHub">
              <Icon.github size={16} />
            </a>
            <a className="proj-icon-link" href={p.demo} target="_blank" rel="noreferrer" title="Demo">
              <Icon.arrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const gridRef = useRef(null);
  useEffect(() => { equalizeGrid(gridRef, '.proj-card'); });
  return (
    <section className="container">
      <SectionHead
        eyebrow="Featured Projects"
        title="Things I built to think with."
        lede="A mix of shipped platforms and side explorations — most recently in multi-agent AI."
      />
      <div ref={gridRef} className="grid g2" style={{ alignItems: 'stretch' }}>
        {DATA.projects.map((p, i) => <ProjectCard key={i} p={p} idx={i} />)}
      </div>
    </section>
  );
}

/* ---------- SKILLS ---------- */
function TechLogo({ name, fallback }) {
  const info = TECH[name];
  const [ok, setOk] = useState(!!info);
  if (!info) return null;
  if (!ok) {
    if (!fallback) return null;
    return (
      <span className="tl-fallback" style={fallback === 'big' ? { width: 36, height: 36, fontSize: 14, borderRadius: 10 } : {}}>
        {name[0]}
      </span>
    );
  }
  return (
    <img
      className={`tlogo${info.invert ? ' inv' : ''}${info.wide ? ' wide' : ''}`}
      src={techLogoURL(info.p)}
      alt=""
      loading="lazy"
      onError={() => setOk(false)}
    />
  );
}

function SkillChip({ name, showLogo }) {
  const hasLogo = !!TECH[name];
  return (
    <span className="chip skill-chip">
      {showLogo && hasLogo && <TechLogo name={name} fallback={false} />}
      {name}
    </span>
  );
}

export function Skills({ t }) {
  const layout   = (t && t.skillLayout)  || 'Cards';
  const showLogo = t ? t.skillLogos !== false : true;
  const mono     = !!(t && t.skillMono);
  const cols     = (t && t.skillCols)    || 3;
  const gridRef  = useRef(null);

  useEffect(() => {
    if (layout !== 'Cards' || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.skill-card');
    cards.forEach(c => { c.style.height = 'auto'; });
    let max = 0;
    cards.forEach(c => { max = Math.max(max, c.offsetHeight); });
    if (max > 0) cards.forEach(c => { c.style.height = max + 'px'; });
  });

  if (layout === 'Cards') {
    return (
      <section className={`container${mono ? ' mono-logos' : ''}`} style={{ paddingTop: '70px' }}>
        <SectionHead
          eyebrow="Skills & Stack"
          title="The toolkit."
          lede="Deep in the JVM and event-driven backends; fluent across cloud, data, and modern AI tooling."
        />
        <div ref={gridRef} className="skills-grid" style={{ '--skill-cols': cols }}>
          {DATA.skills.map((s, i) => {
            const Ic = skillIcons[s.group] || Icon.code;
            return (
              <Reveal key={i} delay={(i % cols) * 60}>
                <div className="card card-hover skill-card">
                  <div className="skill-head">
                    <div className="skill-ic"><Ic size={18} /></div>
                    <div className="skill-group">{s.group}</div>
                  </div>
                  <div className="skill-items">
                    {s.items.map((it, j) => <SkillChip key={j} name={it} showLogo={showLogo} />)}
                  </div>
                  <div className="skill-card-foot">
                    <span className="skill-count mono">{s.items.length} skills</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    );
  }

  if (layout === 'Logo wall') {
    const seen = new Set();
    const wallItems = [];
    DATA.skills.forEach(grp => {
      grp.items.forEach(name => {
        const info = TECH[name];
        if (info && !seen.has(info.p)) { seen.add(info.p); wallItems.push(name); }
      });
    });
    const conceptItems = DATA.skills.flatMap(g => g.items.filter(it => !TECH[it]));
    return (
      <section className={`container${mono ? ' mono-logos' : ''}`} style={{ paddingTop: '70px' }}>
        <SectionHead eyebrow="Skills & Stack" title="The toolkit." lede="Deep in the JVM and event-driven backends; fluent across cloud, data, and modern AI tooling." />
        <Reveal>
          <div className="logo-wall">
            {wallItems.map((name, i) => {
              const label = WALL_LABEL[name] || name;
              return (
                <div className="logo-tile2" key={i}>
                  <TechLogo name={name} fallback="big" />
                  <span className="lt-name">{label}</span>
                </div>
              );
            })}
          </div>
        </Reveal>
        {conceptItems.length > 0 && (
          <Reveal delay={100}>
            <div className="card concept-block">
              <div className="concept-block-h">Concepts &amp; practices</div>
              <div className="concept-chips">
                {conceptItems.map((it, i) => <span key={i} className="chip">{it}</span>)}
              </div>
            </div>
          </Reveal>
        )}
      </section>
    );
  }

  return (
    <section className={`container${mono ? ' mono-logos' : ''}`} style={{ paddingTop: '70px' }}>
      <SectionHead eyebrow="Skills & Stack" title="The toolkit." lede="Deep in the JVM and event-driven backends; fluent across cloud, data, and modern AI tooling." />
      <Reveal>
        <div className="card">
          <div style={{ padding: '8px 22px' }}>
            <div className="skill-rows">
              {DATA.skills.map((s, i) => {
                const Ic = skillIcons[s.group] || Icon.code;
                return (
                  <div key={i} className="skill-row">
                    <div className="sr-cat">
                      <div className="skill-ic"><Ic size={16} /></div>
                      <div className="sr-cat-name">{s.group}</div>
                    </div>
                    <div className="sr-chips">
                      {s.items.map((it, j) => <SkillChip key={j} name={it} showLogo={showLogo} />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- TIMELINE ---------- */
export function Timeline() {
  return (
    <section className="container page-narrow" style={{ margin: '0 auto' }}>
      <SectionHead
        eyebrow="Career Timeline"
        title="From fundamentals to systems leadership."
        lede="Four years of compounding scope — from a CS degree to owning enterprise platforms and Agentic AI."
      />
      <div className="tl">
        <div className="tl-line" />
        {DATA.timeline.map((t, i) => (
          <Reveal key={i} delay={i * 80}>
            <div className="tl-item">
              <div className={`tl-node ${t.kind} ${t.current ? 'current' : ''}`} />
              <div className="tl-year mono">{t.year}</div>
              <div className="tl-title">{t.title}</div>
              <div className="tl-org">{t.org}</div>
              <p className="tl-desc">{t.desc}</p>
              <div className="tl-tech">
                {t.tech.map((x, j) => <Chip key={j} accent={t.kind === 'future'}>{x}</Chip>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- ACHIEVEMENTS ---------- */
export function Achievements() {
  const gridRef = useRef(null);
  useEffect(() => { equalizeGrid(gridRef, '.ach-card'); });
  return (
    <section className="container" style={{ paddingTop: '70px' }}>
      <SectionHead eyebrow="Achievements" title="Recognition & competition." />
      <div ref={gridRef} className="grid g3" style={{ alignItems: 'stretch' }}>
        {DATA.achievements.map((a, i) => {
          const Ic = Icon[a.icon] || Icon.award;
          return (
            <Reveal key={i} delay={(i % 3) * 70}>
              <div className="card card-hover ach-card">
                <div className="ach-ic"><Ic size={19} /></div>
                <div>
                  <div className="ach-title">{a.title}</div>
                  <div className="ach-org mono">{a.org}</div>
                  <p className="ach-desc">{a.desc}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- EDUCATION ---------- */
export function Education() {
  const e = DATA.education;
  return (
    <section className="container" style={{ paddingTop: '70px' }}>
      <SectionHead eyebrow="Education" title="Where the foundation was built." />
      <Reveal>
        <div className="card edu-card">
          <div className="edu-ic"><Icon.gradCap size={26} /></div>
          <div>
            <div className="edu-degree">{e.degree}</div>
            <div className="edu-school">{e.school}</div>
            <div className="edu-meta">
              <span><Icon.mapPin size={13} style={{ verticalAlign: '-2px', marginRight: '5px' }} />{e.location}</span>
              <span>{e.period}</span>
              <span style={{ color: 'var(--accent)' }}>CGPA {e.cgpa}</span>
            </div>
            <ul className="edu-hl">
              {e.highlights.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- CONTACT ---------- */
export function Contact() {
  const p = DATA.profile;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errs, setErrs] = useState({});
  const [sent, setSent] = useState(false);

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = 'Please add your name';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.message.trim().length < 10) e.message = 'A little more detail, please';
    setErrs(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const links = [
    { label: 'Email',    val: p.email,                       ic: Icon.mail,     href: p.links.email },
    { label: 'LinkedIn', val: 'in/arshpreet-singh-bhatia',   ic: Icon.linkedin, href: p.links.linkedin },
    { label: 'GitHub',   val: 'arshpreetsingh134',           ic: Icon.github,   href: p.links.github },
    { label: 'LeetCode', val: 'arshpreetsingh134',           ic: Icon.leetcode, href: p.links.leetcode },
  ];

  return (
    <section className="container">
      <div className="contact-wrap">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="contact-cta" style={{ marginTop: '16px' }}>Let's build something meaningful together.</h2>
          <p className="lede" style={{ marginTop: '18px' }}>
            Open to senior and staff-level roles, system-design conversations, and collaboration on Agentic AI. Fastest way to reach me is email.
          </p>
          <div className="contact-links">
            {links.map((l, i) => {
              const Ic = l.ic;
              return (
                <a key={i} className="contact-link" href={l.href} target="_blank" rel="noreferrer">
                  <div className="cl-ic"><Ic size={18} /></div>
                  <div>
                    <div className="cl-label mono">{l.label}</div>
                    <div className="cl-val">{l.val}</div>
                  </div>
                  <div className="cl-arrow"><Icon.arrowUpRight size={16} /></div>
                </a>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="card" style={{ padding: '28px' }}>
            {sent ? (
              <div>
                <div className="form-ok">
                  <Icon.check size={18} />
                  Thanks, {form.name.split(' ')[0]} — message noted. I'll be in touch.
                </div>
                <p className="text-3" style={{ fontSize: '13px', marginTop: '14px' }}>
                  (This is a design prototype — the form validates but doesn't send. Email me directly to actually reach me.)
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="form-field">
                  <label>Name</label>
                  <input
                    className={errs.name ? 'err' : ''}
                    value={form.name}
                    placeholder="Your name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errs.name && <div className="form-err">{errs.name}</div>}
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input
                    className={errs.email ? 'err' : ''}
                    value={form.email}
                    placeholder="you@company.com"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  {errs.email && <div className="form-err">{errs.email}</div>}
                </div>
                <div className="form-field">
                  <label>Message</label>
                  <textarea
                    className={errs.message ? 'err' : ''}
                    rows={4}
                    value={form.message}
                    placeholder="What would you like to build?"
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errs.message && <div className="form-err">{errs.message}</div>}
                </div>
                <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                  Send message <Icon.arrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
export function Footer({ go }) {
  const p = DATA.profile;
  const cols = [
    { h: 'Navigate', links: [['Home', 'home'], ['Experience', 'experience'], ['Systems', 'systems'], ['Projects', 'projects']] },
    { h: 'Writing',  links: [['Blog', 'blog'], ['Notes', 'notes'], ['Timeline', 'timeline'], ['Contact', 'contact']] },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ maxWidth: '300px' }}>
            <div className="brand" style={{ marginBottom: '12px' }}>
              <div className="brand-mark">A</div>
              <div className="brand-name">Arshpreet <span>Singh Bhatia</span></div>
            </div>
            <p className="text-3" style={{ fontSize: '13.5px', lineHeight: 1.6 }}>
              Senior Software Engineer building scalable systems across payments, manufacturing, and InsurTech.
            </p>
          </div>
          <div className="footer-nav">
            {cols.map((c, i) => (
              <div className="footer-col" key={i}>
                <div className="fc-h">{c.h}</div>
                {c.links.map(([label, id]) => (
                  <a key={id} onClick={() => go(id)}>{label}</a>
                ))}
              </div>
            ))}
            <div className="footer-col">
              <div className="fc-h">Social</div>
              <a href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={p.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={p.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} Arshpreet Singh Bhatia · Built as a personal operating system on the web.</div>
          <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <Icon.arrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
