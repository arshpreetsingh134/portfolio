import React, { useState, useEffect, useRef } from 'react';

export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style = {} }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ eyebrow, title, lede, center }) {
  return (
    <Reveal className="section-head" style={center ? { textAlign: 'center' } : {}}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="h-sec">{title}</h2>
      {lede && <p className="lede" style={center ? { marginInline: 'auto' } : {}}>{lede}</p>}
    </Reveal>
  );
}

export function Chip({ children, accent, href }) {
  const cls = `chip ${accent ? 'chip-accent' : ''}`;
  if (href) return <a className={cls} href={href} target="_blank" rel="noreferrer">{children}</a>;
  return <span className={cls}>{children}</span>;
}

export function Stat({ value, label }) {
  return (
    <div className="stat">
      <div className="stat-val mono">{value}</div>
      <div className="stat-lbl">{label}</div>
    </div>
  );
}

export function Logo({ text, size = 44 }) {
  return (
    <div
      className="logo-tile mono"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {text}
    </div>
  );
}

export function fmtDate(iso, opts) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', opts || { month: 'short', day: 'numeric', year: 'numeric' });
}

export function relTime(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  const day = 86400;
  if (diff < 3600) return Math.max(1, Math.floor(diff / 60)) + 'm';
  if (diff < day) return Math.floor(diff / 3600) + 'h';
  if (diff < day * 7) return Math.floor(diff / day) + 'd';
  return fmtDate(iso, { month: 'short', day: 'numeric' });
}

export function equalizeGrid(containerRef, cardSelector) {
  const el = containerRef && containerRef.current;
  if (!el) return;
  const cards = [...el.querySelectorAll(cardSelector)];
  if (!cards.length) return;
  cards.forEach(c => { c.style.height = 'auto'; });
  const max = Math.max(0, ...cards.map(c => c.offsetHeight));
  if (max > 0) cards.forEach(c => { c.style.height = max + 'px'; });
}
