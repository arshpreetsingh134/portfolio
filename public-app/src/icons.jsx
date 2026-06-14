import React from 'react';

const S = ({ children, size = 18, ...p }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.7} strokeLinecap="round"
    strokeLinejoin="round" {...p}
  >
    {children}
  </svg>
);

export const Icon = {
  search:      (p) => <S {...p}><path d="m21 21-4.3-4.3"/><circle cx={11} cy={11} r={8}/></S>,
  command:     (p) => <S {...p}><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></S>,
  arrowRight:  (p) => <S {...p}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></S>,
  arrowUp:     (p) => <S {...p}><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></S>,
  arrowUpRight:(p) => <S {...p}><path d="M7 7h10v10"/><path d="M7 17 17 7"/></S>,
  download:    (p) => <S {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></S>,
  chevronRight:(p) => <S {...p}><path d="m9 18 6-6-6-6"/></S>,
  chevronDown: (p) => <S {...p}><path d="m6 9 6 6 6-6"/></S>,
  github:      (p) => <S {...p}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 1 5 1 5 1c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 8c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></S>,
  linkedin:    (p) => <S {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><path d="M2 9h4v12H2z"/><circle cx={4} cy={4} r={2}/></S>,
  leetcode:    (p) => <S {...p}><path d="M13.5 3 6 11l4 4"/><path d="M10 19l3.5 2"/><path d="M6.5 13H18"/></S>,
  mail:        (p) => <S {...p}><rect x={3} y={5} width={18} height={14}/><path d="m3 6 9 7 9-7"/></S>,
  sun:         (p) => <S {...p}><circle cx={12} cy={12} r={4}/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></S>,
  moon:        (p) => <S {...p}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></S>,
  monitor:     (p) => <S {...p}><rect x={2} y={4} width={20} height={12}/><path d="M8 20h8"/><path d="M12 16v4"/></S>,
  clock:       (p) => <S {...p}><circle cx={12} cy={12} r={9}/><path d="M12 7v5l3 2"/></S>,
  tag:         (p) => <S {...p}><path d="M12.6 2.6 21 11a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z"/><circle cx={7} cy={7} r={1.2}/></S>,
  heart:       (p) => <S {...p}><path d="M19 5c-1.5-1.6-4-1.7-5.6-.2L12 6.1l-1.4-1.3C9 3.3 6.5 3.4 5 5c-1.6 1.7-1.6 4.3 0 6l7 7 7-7c1.6-1.7 1.6-4.3 0-6z"/></S>,
  share:       (p) => <S {...p}><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></S>,
  mapPin:      (p) => <S {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx={12} cy={10} r={3}/></S>,
  trophy:      (p) => <S {...p}><path d="M6 9a6 6 0 0 0 12 0V3H6z"/><path d="M6 4H3v2a3 3 0 0 0 3 3"/><path d="M18 4h3v2a3 3 0 0 1-3 3"/><path d="M9 21h6"/><path d="M12 15v6"/></S>,
  trending:    (p) => <S {...p}><path d="m3 17 6-6 4 4 7-7"/><path d="M16 8h5v5"/></S>,
  globe:       (p) => <S {...p}><circle cx={12} cy={12} r={9}/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></S>,
  rocket:      (p) => <S {...p}><path d="M5 13c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8a2 2 0 0 0-3 0z"/><path d="M14 7a6 6 0 0 1 6-6 6 6 0 0 1-6 6 8 8 0 0 0-4 4l-2-2a8 8 0 0 1 4-4 6 6 0 0 1 2-2z"/><path d="M9 12l3 3"/></S>,
  award:       (p) => <S {...p}><circle cx={12} cy={8} r={6}/><path d="m9 13.5-2 8 5-3 5 3-2-8"/></S>,
  star:        (p) => <S {...p}><path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 17.8 6.7 19.6l1.1-6L3.4 9.4l6-.8z"/></S>,
  layers:      (p) => <S {...p}><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></S>,
  terminal:    (p) => <S {...p}><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></S>,
  zap:         (p) => <S {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></S>,
  database:    (p) => <S {...p}><ellipse cx={12} cy={5} rx={8} ry={3}/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></S>,
  cloud:       (p) => <S {...p}><path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.5A4 4 0 0 0 6.5 19z"/></S>,
  cpu:         (p) => <S {...p}><rect x={6} y={6} width={12} height={12}/><rect x={9} y={9} width={6} height={6}/><path d="M9 2v2"/><path d="M15 2v2"/><path d="M9 20v2"/><path d="M15 20v2"/><path d="M2 9h2"/><path d="M2 15h2"/><path d="M20 9h2"/><path d="M20 15h2"/></S>,
  briefcase:   (p) => <S {...p}><rect x={3} y={8} width={18} height={12}/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></S>,
  gradCap:     (p) => <S {...p}><path d="M22 9 12 5 2 9l10 4 10-4z"/><path d="M6 11v5c0 1.3 2.7 3 6 3s6-1.7 6-3v-5"/><path d="M22 9v5"/></S>,
  code:        (p) => <S {...p}><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></S>,
  file:        (p) => <S {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6"/><path d="M9 17h4"/></S>,
  msg:         (p) => <S {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></S>,
  home:        (p) => <S {...p}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></S>,
  user:        (p) => <S {...p}><path d="M20 21a8 8 0 1 0-16 0"/><circle cx={12} cy={8} r={4}/></S>,
  enter:       (p) => <S {...p}><path d="M9 10 4 15l5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></S>,
  x:           (p) => <S {...p}><path d="M18 6 6 18"/><path d="M6 6l12 12"/></S>,
  check:       (p) => <S {...p}><path d="M20 6 9 17l-5-5"/></S>,
  list:        (p) => <S {...p}><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></S>,
  sparkle:     (p) => <S {...p}><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6 6 2 2"/><path d="m16 16 2 2"/><path d="m16 8 2-2"/><path d="m6 18 2-2"/></S>,
  dl:          (p) => <S {...p}><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/></S>,
  phone:       (p) => <S {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></S>,
  server:      (p) => <S {...p}><rect x={2} y={2} width={20} height={8} rx={2}/><rect x={2} y={14} width={20} height={8} rx={2}/><path d="M6 6h.01"/><path d="M6 18h.01"/></S>,
};
