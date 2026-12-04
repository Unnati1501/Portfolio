import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own domain. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'pulse' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="115" r="76" strokeWidth="1.2" strokeOpacity="0.3" />
            <circle cx="290" cy="115" r="52" strokeWidth="1.5" strokeOpacity="0.55" strokeDasharray="5 5" />
            <path d="M180 160 L225 138 L258 152 L292 88 L328 106 L372 52" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9" />
            {[
              [225, 138],
              [258, 152],
              [292, 88],
              [328, 106],
              [372, 52],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5" fill={a} fillOpacity="0.9" stroke="none" />
            ))}
          </g>
        )}
        {project.motif === 'store' && (
          <g fill="none" stroke={a}>
            <rect x="206" y="64" width="144" height="106" rx="14" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M236 64 C236 38 320 38 320 64" strokeWidth="2.4" strokeOpacity="0.85" />
            <rect x="226" y="92" width="46" height="52" rx="8" strokeWidth="1.5" strokeOpacity="0.65" fill={a} fillOpacity="0.12" />
            <rect x="284" y="92" width="46" height="22" rx="6" strokeWidth="1.5" strokeOpacity="0.55" />
            <rect x="284" y="122" width="46" height="22" rx="6" strokeWidth="1.5" strokeOpacity="0.35" />
            <path d="M196 196 h166" strokeWidth="1.6" strokeOpacity="0.45" />
            <path d="M196 212 h120" strokeWidth="1.2" strokeOpacity="0.25" />
          </g>
        )}
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'bars' && (
          <g fill="none" stroke={a}>
            {[
              { x: 200, h: 64, o: 0.4 },
              { x: 234, h: 102, o: 0.65 },
              { x: 268, h: 82, o: 0.55 },
              { x: 302, h: 132, o: 0.9 },
              { x: 336, h: 112, o: 0.75 },
            ].map((b) => (
              <rect
                key={b.x}
                x={b.x}
                y={184 - b.h}
                width="22"
                height={b.h}
                rx="5"
                strokeWidth="1.6"
                strokeOpacity={b.o}
                fill={a}
                fillOpacity={b.o * 0.25}
              />
            ))}
            <path d="M188 198 h188" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h144" strokeWidth="1" strokeOpacity="0.3" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M6 5v14c0 4.5 2.7 7.5 6 7.5s6-3 6-7.5V5" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
