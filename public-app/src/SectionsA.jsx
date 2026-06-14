import React, { useState } from 'react';
import { Icon } from './icons.jsx';
import DATA from './data.js';
import { Reveal, SectionHead, Chip, Stat, Logo } from './Primitives.jsx';

export function Hero({ go }) {
  const p = DATA.profile;
  return (
    <section className="hero container">
      <div className="hero-grid">
        <div className="hero-left fadeup">
          <div className="hero-status">
            <span className="dot" />
            Available for senior &amp; staff-level work
          </div>
          <h1 className="display">
            Arshpreet<br /><span className="grad">Singh Bhatia</span>
          </h1>
          <div className="hero-role">
            {p.role}
            <span className="tagline">· {p.tagline}</span>
          </div>
          <p className="lede" style={{ fontSize: '20px', color: 'var(--text)', marginBottom: '10px', fontWeight: 450 }}>
            {p.headline}
          </p>
          <p className="lede">{p.subheadline}</p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => go('experience')}>
              View Experience <Icon.arrowRight size={16} />
            </button>
            <button className="btn btn-ghost" onClick={() => go('blog')}>
              <Icon.file size={16} /> Read My Writing
            </button>
            <a
              href="https://rjywlwxobvntyggacmeo.supabase.co/storage/v1/object/public/multimedia/Arshpreet_Bhatia_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon.download size={16} /> Resume
            </a>
          </div>
          <div className="hero-stats">
            {p.stats.map((s, i) => <Stat key={i} value={s.value} label={s.label} />)}
          </div>
        </div>
        <div className="hero-photo fadeup" style={{ animationDelay: '0.15s' }}>
          <div className="photo-frame">
            <img src="/profile.png" alt={p.name} />
            <div className="photo-tag">
              <span className="dot" />
              <div>
                <div className="pt-name">Hyderabad, India</div>
                <div className="pt-sub">GMT +5:30 · building</div>
              </div>
            </div>
          </div>
          <div className="photo-float pf-top">
            <div className="pf-ic"><Icon.trending size={16} /></div>
            <div>
              <div className="pf-v">3 promotions</div>
              <div className="pf-l">in &lt; 3 years</div>
            </div>
          </div>
          <div className="photo-float pf-bot">
            <div className="pf-ic"><Icon.zap size={16} /></div>
            <div>
              <div className="pf-v">96% faster</div>
              <div className="pf-l">API latency</div>
            </div>
          </div>
          <div className="photo-float pf-tl">
            <div className="pf-ic"><Icon.cpu size={16} /></div>
            <div>
              <div className="pf-v">Agent Studio</div>
              <div className="pf-l">LangGraph · MCP · Claude</div>
            </div>
          </div>
          <div className="photo-float pf-mr">
            <div className="pf-ic"><Icon.layers size={16} /></div>
            <div>
              <div className="pf-v">10k+ users</div>
              <div className="pf-l">enterprise platform</div>
            </div>
          </div>
          <div className="photo-float pf-br">
            <div className="pf-ic"><Icon.rocket size={16} /></div>
            <div>
              <div className="pf-v">45% revenue</div>
              <div className="pf-l">growth driven</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="container" style={{ paddingTop: '40px', paddingBottom: '30px' }}>
      <SectionHead eyebrow="About" title="Engineer who ships outcomes, not just code." />
      <div className="about-grid">
        <Reveal delay={60}>
          {DATA.about.slice(0, 2).map((t, i) => <p key={i}>{t}</p>)}
        </Reveal>
        <Reveal delay={140}>
          {DATA.about.slice(2).map((t, i) => <p key={i}>{t}</p>)}
        </Reveal>
      </div>
    </section>
  );
}

function ExperienceItem({ e, open, onToggle, idx }) {
  return (
    <Reveal delay={idx * 70}>
      <div className="card exp-item">
        <div className="exp-head" onClick={onToggle}>
          <Logo text={e.logo} size={46} />
          <div className="exp-meta">
            <div className="exp-top">
              <div className="exp-co">
                {e.company}
                {e.current && (
                  <span className="chip chip-accent" style={{ fontSize: '10.5px', padding: '3px 8px' }}>
                    <span className="dot" /> Current
                  </span>
                )}
              </div>
              <div className="exp-period">{e.period}</div>
            </div>
            <div className="exp-role">{e.role}</div>
            <p className="exp-sum">{e.summary}</p>
          </div>
          {e.impact && (
            <div className="exp-impact">
              <div className="iv mono">{e.impact.value}</div>
              <div className="il">{e.impact.label}</div>
            </div>
          )}
        </div>
        <div className={`exp-toggle ${open ? 'open' : ''}`} onClick={onToggle}>
          {open ? 'Hide details' : 'Show achievements & stack'}
          <Icon.chevronDown size={15} />
        </div>
        <div className="exp-body" style={{ maxHeight: open ? '900px' : '0' }}>
          <ul className="exp-ach">
            {e.achievements.map((a, i) => (
              <li key={i}><span className="b" /><span>{a}</span></li>
            ))}
          </ul>
          <div className="exp-stack">
            {e.stack.map((s, i) => <Chip key={i}>{s}</Chip>)}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section className="container">
      <SectionHead
        eyebrow="Experience"
        title="Four years, four kinds of hard problems."
        lede="Payments, manufacturing intelligence, and InsurTech — each with its own definition of correctness, scale, and risk."
      />
      <div className="grid" style={{ gap: '16px' }}>
        {DATA.experience.map((e, i) => (
          <ExperienceItem
            key={i} e={e} idx={i}
            open={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  );
}

function SystemCard({ s, idx }) {
  return (
    <Reveal delay={idx * 90}>
      <div className="card card-hover sys-card">
        <div className="sys-top">
          <div className="sys-org mono">{s.org}</div>
          <h3 className="sys-name">{s.name}</h3>
          <p className="sys-tag">{s.tagline}</p>
        </div>
        <div className="placeholder sys-diagram">architecture diagram ↗<br />to be added</div>
        <div className="sys-body">
          <div className="sys-label">Business problem</div>
          <p className="sys-prob">{s.problem}</p>
          <div className="sys-label">Technical challenges</div>
          <ul className="sys-chal">
            {s.challenges.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
          <div className="sys-label">What it covers</div>
          <div className="sys-hl">
            {s.highlights.map((x, i) => <Chip key={i}>{x}</Chip>)}
          </div>
          <div className="sys-label">Stack</div>
          <div className="sys-hl">
            {s.stack.map((x, i) => <Chip key={i} accent>{x}</Chip>)}
          </div>
        </div>
        <div className="sys-foot">
          <div className="sys-metric">
            <span className="mv mono">{s.metric.value}</span>{' '}
            <span className="ml">{s.metric.label}</span>
          </div>
          <span className="chip mono" style={{ color: 'var(--text-3)' }}>write-up soon</span>
        </div>
      </div>
    </Reveal>
  );
}

export function Systems() {
  return (
    <section className="container">
      <SectionHead
        eyebrow="Systems I've Built"
        title="Architecture & systems thinking, in production."
        lede="Three platforms I've owned end-to-end. Diagrams and deep-dive write-ups are coming — the structure below is built to drop them in."
      />
      <div className="grid g3" style={{ alignItems: 'stretch' }}>
        {DATA.systems.map((s, i) => <SystemCard key={i} s={s} idx={i} />)}
      </div>
    </section>
  );
}
