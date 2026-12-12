import { cx } from '../../components/ui/cx'
import type { CoverSlide, PillarItem } from '../slides'

/**
 * Shared Sakib character portrait used across slides so the child stays visually consistent
 * (warm hair sweep, collared white school shirt with slate vest/trim).
 */
export function SakibAvatar({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden
      className={cx('shrink-0', className)}
    >
      <circle cx="32" cy="32" r="30" className="fill-accent-50 stroke-accent/60" strokeWidth="2" />
      {/* Shoulders / school uniform collar */}
      <path d="M14 58 C16 46, 23 42, 32 42 C41 42, 48 46, 50 58" className="fill-brand-700" />
      <path d="M25 42 L32 49 L39 42" className="fill-white stroke-brand-200" strokeWidth="1.2" />
      {/* Neck & face */}
      <rect x="28" y="36" width="8" height="8" rx="3" fill="#f3c6a5" />
      <circle cx="32" cy="28" r="13" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1.6" />
      {/* Hair */}
      <path
        d="M19 27 C19 16, 27 12, 35 13 C41 14, 46 19, 45 26 C42 21, 36 20, 30 21 C25 22, 21 24, 19 27 Z"
        fill="#1d1e26"
      />
      {/* Friendly eyes & warm smile */}
      <circle cx="27" cy="28" r="1.6" fill="#1d1e26" />
      <circle cx="37" cy="28" r="1.6" fill="#1d1e26" />
      <path d="M27.5 33.5 Q32 37.5 36.5 33.5" fill="none" stroke="#1d1e26" strokeWidth="1.7" strokeLinecap="round" />
      {/* Soft cheek warmth */}
      <circle cx="23.5" cy="31.5" r="2.2" className="fill-coral/30" />
      <circle cx="40.5" cy="31.5" r="2.2" className="fill-coral/30" />
    </svg>
  )
}

/** Slide 1 & Page Hero: Einzo = Einstein × Picasso Venn diagram with precision orbital geometry and layered motion. */
export function EinzoDiagram({ venn, className }: { venn: CoverSlide['venn']; className?: string }) {
  return (
    <div className={cx('relative mx-auto w-full max-w-[460px]', className)}>
      <svg
        viewBox="0 0 460 305"
        role="img"
        aria-label={`${venn.science} × ${venn.art} = ${venn.center}`}
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id="einzo-sky" cx="34%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#4cc9f0" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#4cc9f0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#4cc9f0" stopOpacity="0.03" />
          </radialGradient>
          <radialGradient id="einzo-coral" cx="66%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#ff6b6b" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#ffc93c" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffc93c" stopOpacity="0.03" />
          </radialGradient>
          <radialGradient id="einzo-core-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0a93b" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#4cc9f0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e0a93b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="einzo-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4cc9f0" />
            <stop offset="50%" stopColor="#e0a93b" />
            <stop offset="100%" stopColor="#ff6b6b" />
          </linearGradient>
          <linearGradient id="einzo-brush-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="50%" stopColor="#e0a93b" />
            <stop offset="100%" stopColor="#52b788" />
          </linearGradient>
          <filter id="einzo-medallion-shadow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1d1e26" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Outer counter-rotating precision orbital rings */}
        <circle
          cx="230"
          cy="145"
          r="148"
          fill="none"
          className="einzo-orbit-spin stroke-brand-300/65"
          strokeDasharray="2 8"
          strokeWidth="1.4"
        />
        <circle
          cx="230"
          cy="145"
          r="134"
          fill="none"
          className="einzo-orbit-ccw stroke-accent/35"
          strokeDasharray="14 10 2 10"
          strokeWidth="1.2"
        />

        {/* Geometrically anchored Venn synthesis */}
        <g className="einzo-venn-breathe">
          {/* Left circle: Scientist (Einstein) */}
          <circle cx="162" cy="145" r="112" fill="url(#einzo-sky)" className="stroke-sky/90" strokeWidth="2.2" />
          <circle cx="162" cy="145" r="105" fill="none" className="stroke-sky/25" strokeWidth="1" strokeDasharray="4 6" />

          {/* Rotating precision atom */}
          <g transform="translate(102 145)">
            <g className="einzo-atom-spin">
              <ellipse cx="0" cy="0" rx="28" ry="10.5" fill="none" className="stroke-brand-800/90" strokeWidth="1.8" />
              <ellipse cx="0" cy="0" rx="28" ry="10.5" fill="none" className="stroke-brand-800/90" strokeWidth="1.8" transform="rotate(60)" />
              <ellipse cx="0" cy="0" rx="28" ry="10.5" fill="none" className="stroke-brand-800/90" strokeWidth="1.8" transform="rotate(-60)" />
              {/* Orbiting electrons */}
              <circle cx="28" cy="0" r="2.8" className="fill-sky stroke-white" strokeWidth="0.8" />
              <circle cx="-14" cy="24.2" r="2.6" className="fill-accent stroke-white" strokeWidth="0.8" />
            </g>
            <circle cx="0" cy="0" r="5.5" className="fill-sky stroke-brand-800" strokeWidth="1.6" />
          </g>

          {/* Curiosity sparks */}
          <circle cx="132" cy="78" r="3.5" className="einzo-sparkle-twinkle fill-sky" />
          <circle cx="88" cy="96" r="2.2" className="fill-brand-500/80" />
          <path d="M98 198 L106 198 M102 194 L102 202" className="stroke-brand-700/80" strokeWidth="1.8" strokeLinecap="round" />

          {/* Right circle: Artist (Picasso) */}
          <circle cx="298" cy="145" r="112" fill="url(#einzo-coral)" className="stroke-coral/90" strokeWidth="2.2" />
          <circle cx="298" cy="145" r="105" fill="none" className="stroke-coral/25" strokeWidth="1" strokeDasharray="4 6" />

          {/* Expressive brush ribbon & color palette */}
          <g transform="translate(358 145)">
            <circle cx="0" cy="-6" r="24" className="fill-white/45" />
            <path d="M-24 14 C -10 -14, 10 18, 24 -12" stroke="url(#einzo-brush-grad)" strokeWidth="4.6" fill="none" strokeLinecap="round" />
            <circle cx="-15" cy="-16" r="5" className="fill-sun stroke-white" strokeWidth="1.2" />
            <circle cx="0" cy="-22" r="5" className="fill-coral stroke-white" strokeWidth="1.2" />
            <circle cx="15" cy="-16" r="5" className="fill-leaf stroke-white" strokeWidth="1.2" />
          </g>

          {/* Twinkling 4-point creative stars */}
          <path
            d="M334 76 L337 83 L344 86 L337 89 L334 96 L331 89 L324 86 L331 83 Z"
            className="einzo-sparkle-twinkle fill-accent"
          />
          <circle cx="364" cy="198" r="2.8" className="fill-coral/75" />
        </g>

        {/* Center intersection medallion with pulsing radiance */}
        <circle cx="230" cy="145" r="72" fill="url(#einzo-core-halo)" className="einzo-core-radiance" />
        <g filter="url(#einzo-medallion-shadow)">
          <circle cx="230" cy="145" r="49" fill="white" stroke="url(#einzo-ring-grad)" strokeWidth="2.8" />
        </g>
        <circle cx="230" cy="145" r="41.5" fill="none" className="stroke-accent/70" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="230" y="152.5" textAnchor="middle" className="fill-ink font-display text-[22px] font-extrabold tracking-tight">
          {venn.center}
        </text>
      </svg>

      {/* Clean editorial labels below so English and Bangla wrap cleanly without clipping */}
      <div className="mt-2.5 grid grid-cols-2 gap-3 text-center">
        <div className="flex items-center justify-center gap-2 rounded-xl bg-sky/10 px-3 py-1.5 ring-1 ring-sky/25">
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-sky shadow-2xs" />
          <p className="text-xs font-bold text-brand-900 sm:text-sm">{venn.science}</p>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-coral/10 px-3 py-1.5 ring-1 ring-coral/25">
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-coral shadow-2xs" />
          <p className="text-xs font-bold text-brand-900 sm:text-sm">{venn.art}</p>
        </div>
      </div>
    </div>
  )
}

/** Slide 2: Bespoke animated SVG depicting one teacher and three learners at visibly different paces. */
export function ClassroomChallengeSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 290"
      aria-hidden
      className={cx('h-auto w-full', className)}
    >
      {/* Classroom wall & warm sunlit window */}
      <rect x="8" y="8" width="424" height="274" rx="24" className="fill-surface stroke-brand-200" strokeWidth="1.5" />
      <rect x="26" y="24" width="66" height="76" rx="10" className="fill-sky/15 stroke-brand-300" strokeWidth="1.5" />
      <line x1="59" y1="24" x2="59" y2="100" className="stroke-brand-200" strokeWidth="1.2" />
      <line x1="26" y1="62" x2="92" y2="62" className="stroke-brand-200" strokeWidth="1.2" />

      {/* Chalkboard / whiteboard */}
      <rect x="112" y="24" width="222" height="86" rx="12" className="fill-brand-800 stroke-brand-700" strokeWidth="2" />
      <line x1="134" y1="50" x2="226" y2="50" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
      <line x1="134" y1="69" x2="202" y2="69" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="248" y="42" width="66" height="46" rx="6" fill="none" stroke="#ffc93c" strokeOpacity="0.75" strokeWidth="2" />
      <path d="M260 74 L274 57 L286 69 L302 52" fill="none" stroke="#52b788" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Subtle attention arcs radiating from teacher toward the 3 different-paced desks */}
      <path
        d="M352 126 Q240 120 96 160"
        fill="none"
        className="classroom-attention-arc stroke-sky/60"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <path
        d="M352 130 Q285 138 220 162"
        fill="none"
        className="classroom-attention-arc stroke-accent/70"
        style={{ animationDelay: '0.5s' }}
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <path
        d="M352 134 Q348 148 342 162"
        fill="none"
        className="classroom-attention-arc stroke-coral/60"
        style={{ animationDelay: '1s' }}
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />

      {/* Caring teacher at front */}
      <g transform="translate(370 78)">
        <path d="M-19 54 C-17 34, -9 27, 0 27 C9 27, 17 34, 19 54 Z" className="fill-leaf-700" />
        <circle cx="0" cy="14" r="11.5" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-11.5 12 C-10 3, 10 3, 11.5 12 C6 8, -6 8, -11.5 12 Z" fill="#1d1e26" />
        <circle cx="-3.5" cy="14" r="1.2" fill="#1d1e26" />
        <circle cx="3.5" cy="14" r="1.2" fill="#1d1e26" />
        <path d="M-3 18.5 Q0 21 3 18.5" fill="none" stroke="#1d1e26" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Floor band */}
      <rect x="10" y="236" width="420" height="44" rx="16" className="fill-brand-50" />

      {/* Desk 1 (Left): Fast-paced eager learner raising hand */}
      <g transform="translate(92 170)">
        {/* Fast pace indicator bar */}
        <rect x="-26" y="-38" width="52" height="5" rx="2.5" className="fill-brand-100" />
        <rect x="-26" y="-38" width="44" height="5" rx="2.5" className="fill-leaf" />
        <circle cx="0" cy="6" r="12.5" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-12.5 5 C-11 -6, 11 -6, 12.5 5 Z" fill="#1d1e26" />
        <path d="M13 18 L23 -7" stroke="#f6cfb2" strokeWidth="5" strokeLinecap="round" />
        <path d="M-16 38 C-15 23, 15 23, 16 38 Z" className="fill-sky" />
        <rect x="-34" y="36" width="68" height="11" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        {/* Animated thought badge: ! */}
        <g className="classroom-pace-fast">
          <circle cx="26" cy="-22" r="12" className="fill-leaf-50 stroke-leaf" strokeWidth="1.6" />
          <text x="26" y="-17.5" textAnchor="middle" className="fill-leaf-700 text-[13px] font-extrabold">!</text>
        </g>
      </g>

      {/* Desk 2 (Middle): Sakib thinking quietly — needs more time */}
      <g transform="translate(220 172)">
        {/* Slower pace indicator bar */}
        <rect x="-26" y="-40" width="52" height="5" rx="2.5" className="fill-brand-100" />
        <rect x="-26" y="-40" width="20" height="5" rx="2.5" className="fill-accent" />
        <circle cx="0" cy="6" r="12.5" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-12.5 5 C-11 -6, 11 -6, 12.5 5 C8 1, -4 1, -12.5 5 Z" fill="#1d1e26" />
        <path d="M-16 38 C-15 23, 15 23, 16 38 Z" className="fill-brand-700" />
        <rect x="-36" y="36" width="72" height="11" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        <rect x="-15" y="31" width="30" height="6" rx="2" className="fill-white stroke-brand-400" strokeWidth="1" />
        {/* Animated question bubble */}
        <g className="classroom-pace-slow">
          <circle cx="24" cy="-20" r="13" className="fill-accent-50 stroke-accent" strokeWidth="1.6" />
          <text x="24" y="-15.5" textAnchor="middle" className="fill-accent-800 text-[14px] font-extrabold">?</text>
        </g>
      </g>

      {/* Desk 3 (Right): Creative learner exploring ideas */}
      <g transform="translate(348 172)">
        {/* Creative pace indicator bar */}
        <rect x="-26" y="-40" width="52" height="5" rx="2.5" className="fill-brand-100" />
        <rect x="-26" y="-40" width="34" height="5" rx="2.5" className="fill-coral" />
        <circle cx="0" cy="6" r="12.5" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-13.5 6 C-12 -7, 12 -7, 13.5 6 Z" fill="#1d1e26" />
        <circle cx="-12.5" cy="10" r="4" fill="#1d1e26" />
        <path d="M-16 38 C-15 23, 15 23, 16 38 Z" className="fill-coral/80" />
        <rect x="-34" y="36" width="68" height="11" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        {/* Animated sparkle bubble */}
        <g className="classroom-sparkle">
          <circle cx="-24" cy="-20" r="12" className="fill-coral/15 stroke-coral" strokeWidth="1.6" />
          <path d="M-24 -27 L-21.5 -21.5 L-16 -19.5 L-21.5 -17.5 L-24 -12 L-26.5 -17.5 L-32 -19.5 L-26.5 -21.5 Z" className="fill-coral" />
        </g>
      </g>
    </svg>
  )
}

/** Slide 3: Circular balance diagram keeping the teacher at the center of the loop. */
export function BalanceCycleSvg({
  labels,
  centerLabel,
  className,
}: {
  labels: [string, string, string]
  centerLabel: string
  className?: string
}) {
  return (
    <svg viewBox="0 0 380 320" aria-hidden className={cx('h-auto w-full max-w-[360px]', className)}>
      <defs>
        <filter id="balance-pill-shadow" x="-15%" y="-25%" width="130%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1d1e26" floodOpacity="0.07" />
        </filter>
        <marker id="bal-arrow-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="fill-sky" />
        </marker>
        <marker id="bal-arrow-leaf" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="fill-leaf" />
        </marker>
        <marker id="bal-arrow-accent" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="fill-accent" />
        </marker>
      </defs>

      {/* Subtle outer halo */}
      <circle cx="190" cy="162" r="120" fill="none" className="stroke-brand-100" strokeWidth="1" />

      {/* Circular flow ring */}
      <circle
        cx="190"
        cy="162"
        r="104"
        fill="none"
        className="stroke-brand-200/80"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      {/* Directional arcs with crisp arrowheads */}
      <path d="M235 67 A104 104 0 0 1 291 190" fill="none" className="stroke-sky" strokeWidth="3.2" strokeLinecap="round" markerEnd="url(#bal-arrow-sky)" />
      <path d="M268 236 A104 104 0 0 1 112 236" fill="none" className="stroke-leaf" strokeWidth="3.2" strokeLinecap="round" markerEnd="url(#bal-arrow-leaf)" />
      <path d="M89 190 A104 104 0 0 1 145 67" fill="none" className="stroke-accent" strokeWidth="3.2" strokeLinecap="round" markerEnd="url(#bal-arrow-accent)" />

      {/* Center Teacher Hub */}
      <circle cx="190" cy="162" r="62" className="fill-brand-50/70" />
      <g filter="url(#balance-pill-shadow)">
        <circle cx="190" cy="162" r="53" className="fill-white stroke-brand-700" strokeWidth="2.2" />
      </g>
      <circle cx="190" cy="162" r="46" fill="none" className="stroke-brand-200" strokeWidth="1" strokeDasharray="3 3" />
      <g transform="translate(190 149)">
        <circle cx="0" cy="-7" r="8.5" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.4" />
        <path d="M-8.5 -8 C-7.5 -17, 7.5 -17, 8.5 -8 Z" fill="#1d1e26" />
        <path d="M-14 15 C-13 4, 13 4, 14 15 Z" className="fill-brand-800" />
      </g>
      <text x="190" y="189" textAnchor="middle" className="fill-ink font-display text-[11px] font-extrabold">
        {centerLabel}
      </text>

      {/* Node 1 Top: Learn & Explore */}
      <g transform="translate(190 46)" filter="url(#balance-pill-shadow)">
        <rect x="-78" y="-21" width="156" height="42" rx="21" className="fill-white stroke-sky" strokeWidth="2" />
        <circle cx="-54" cy="0" r="13.5" className="fill-sky/15" />
        <rect x="-60" y="-6" width="12" height="13" rx="2" className="fill-white stroke-brand-800" strokeWidth="1.5" />
        <line x1="-57" y1="-2" x2="-51" y2="-2" className="stroke-brand-700" strokeWidth="1.3" />
        <line x1="-57" y1="2" x2="-51" y2="2" className="stroke-brand-700" strokeWidth="1.3" />
        <text x="10" y="4" textAnchor="middle" className="fill-ink font-display text-[11.5px] font-bold">
          {labels[0]}
        </text>
      </g>

      {/* Node 2 Bottom-Right: Teacher Review */}
      <g transform="translate(290 246)" filter="url(#balance-pill-shadow)">
        <rect x="-80" y="-21" width="160" height="42" rx="21" className="fill-white stroke-leaf" strokeWidth="2" />
        <circle cx="-56" cy="0" r="13.5" className="fill-leaf-50" />
        <path d="M-61 0 L-57 4 L-50 -4" fill="none" className="stroke-leaf-700" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="10" y="4" textAnchor="middle" className="fill-ink font-display text-[11.5px] font-bold">
          {labels[1]}
        </text>
      </g>

      {/* Node 3 Bottom-Left: Next Step */}
      <g transform="translate(90 246)" filter="url(#balance-pill-shadow)">
        <rect x="-80" y="-21" width="160" height="42" rx="21" className="fill-white stroke-accent" strokeWidth="2" />
        <circle cx="-56" cy="0" r="13.5" className="fill-accent-50" />
        <circle cx="-56" cy="0" r="5" className="fill-accent" />
        <text x="10" y="4" textAnchor="middle" className="fill-ink font-display text-[11.5px] font-bold">
          {labels[2]}
        </text>
      </g>
    </svg>
  )
}

/** Slide 4: Nostalgic Yesterday panel art (blackboard & stacked textbooks). */
export function YesterdayVisualSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 110" aria-hidden className={cx('h-auto w-full', className)}>
      <rect x="6" y="8" width="208" height="94" rx="14" className="fill-brand-100/70 stroke-brand-200" strokeWidth="1.3" />
      {/* Chalkboard */}
      <rect x="24" y="20" width="106" height="64" rx="6" className="fill-brand-800 stroke-brand-600" strokeWidth="2.5" />
      <line x1="36" y1="38" x2="108" y2="38" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="52" x2="94" y2="52" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="66" x2="80" y2="66" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="52" y="81" width="18" height="4" rx="1" className="fill-accent" />
      {/* Stacked textbooks */}
      <rect x="148" y="66" width="50" height="16" rx="3" className="fill-brand-700 stroke-brand-900" strokeWidth="1.2" />
      <rect x="152" y="50" width="44" height="16" rx="3" className="fill-brand-400 stroke-brand-700" strokeWidth="1.2" />
      <rect x="156" y="34" width="38" height="16" rx="3" className="fill-white stroke-brand-600" strokeWidth="1.2" />
    </svg>
  )
}

/** Slide 4: Modern Today panel art (connected tools, AI horizon, parent & child). */
export function TodayVisualSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 110" aria-hidden className={cx('h-auto w-full', className)}>
      <rect x="6" y="8" width="208" height="94" rx="14" className="fill-accent-50/70 stroke-accent/40" strokeWidth="1.3" />
      {/* Connected horizon lines */}
      <path d="M26 76 C58 58, 92 64, 126 38 C154 20, 178 36, 198 26" fill="none" className="stroke-sky" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="52" cy="64" r="5" className="fill-sky" />
      <circle cx="126" cy="38" r="6" className="fill-accent" />
      <circle cx="182" cy="30" r="5" className="fill-leaf" />
      {/* Mini laptop + phone */}
      <rect x="30" y="30" width="44" height="28" rx="4" className="fill-white stroke-brand-700" strokeWidth="1.6" />
      <line x1="24" y1="60" x2="80" y2="60" className="stroke-brand-700" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="92" y="26" width="18" height="32" rx="3" className="fill-white stroke-brand-700" strokeWidth="1.6" />
      {/* Parent & child silhouettes walking together */}
      <g transform="translate(154 78)">
        {/* Parent */}
        <circle cx="-12" cy="-22" r="7" className="fill-brand-800" />
        <path d="M-21 12 C-21 -6, -3 -6, -3 12 Z" className="fill-brand-800" />
        {/* Sakib */}
        <circle cx="10" cy="-12" r="5.5" className="fill-brand-700" />
        <path d="M2 12 C2 -2, 18 -2, 18 12 Z" className="fill-accent-800" />
      </g>
    </svg>
  )
}

/** Slide 6: Small bespoke illustrative vignette for each of the 5 pillars. */
export function PillarVignetteSvg({ id }: { id: PillarItem['id'] }) {
  switch (id) {
    case 'policy8':
      return (
        <svg viewBox="0 0 80 40" aria-hidden className="h-9 w-18 shrink-0">
          <rect x="6" y="6" width="44" height="28" rx="5" className="fill-white stroke-sky" strokeWidth="1.6" />
          <circle cx="17" cy="15" r="3" className="fill-sky" />
          <line x1="24" y1="15" x2="42" y2="15" className="stroke-brand-400" strokeWidth="2" strokeLinecap="round" />
          <circle cx="17" cy="25" r="3" className="fill-brand-200" />
          <line x1="24" y1="25" x2="38" y2="25" className="stroke-brand-300" strokeWidth="2" strokeLinecap="round" />
          <circle cx="62" cy="20" r="11" className="fill-leaf-50 stroke-leaf" strokeWidth="1.6" />
          <path d="M57 20 L60.5 23.5 L67 16.5" fill="none" className="stroke-leaf-700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'policy1':
      return (
        <svg viewBox="0 0 80 40" aria-hidden className="h-9 w-18 shrink-0">
          <rect x="8" y="26" width="16" height="8" rx="3" className="fill-leaf/30 stroke-leaf" strokeWidth="1.4" />
          <rect x="28" y="19" width="18" height="15" rx="3" className="fill-leaf/45 stroke-leaf" strokeWidth="1.4" />
          <rect x="50" y="10" width="22" height="24" rx="3" className="fill-leaf-50 stroke-leaf-700" strokeWidth="1.6" />
          <circle cx="61" cy="18" r="3.5" className="fill-accent" />
        </svg>
      )
    case 'policy2':
      return (
        <svg viewBox="0 0 80 40" aria-hidden className="h-9 w-18 shrink-0">
          <rect x="10" y="16" width="16" height="16" rx="3" className="fill-sun/40 stroke-accent" strokeWidth="1.5" />
          <polygon points="40,8 50,32 30,32" className="fill-leaf/30 stroke-leaf-700" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="64" cy="23" r="9" className="fill-coral/25 stroke-coral" strokeWidth="1.5" />
        </svg>
      )
    case 'policy19':
      return (
        <svg viewBox="0 0 80 40" aria-hidden className="h-9 w-18 shrink-0">
          <circle cx="24" cy="22" r="11" fill="none" className="stroke-coral" strokeWidth="2" />
          <circle cx="24" cy="22" r="3" className="fill-sun" />
          <line x1="24" y1="11" x2="24" y2="33" className="stroke-coral/60" strokeWidth="1.2" />
          <line x1="13" y1="22" x2="35" y2="22" className="stroke-coral/60" strokeWidth="1.2" />
          <path d="M44 26 C52 10, 62 30, 72 12" fill="none" className="stroke-brand-700" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="68" cy="27" r="3.5" className="fill-accent" />
        </svg>
      )
    case 'policy5':
      return (
        <svg viewBox="0 0 80 40" aria-hidden className="h-9 w-18 shrink-0">
          {/* Boat floating on water vs pebble */}
          <path d="M12 22 L40 22 L34 29 L18 29 Z" className="fill-accent/40 stroke-brand-800" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M26 22 L26 11 L35 19 Z" className="fill-white stroke-brand-700" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M8 30 Q20 27 32 30 T56 30 T74 30" fill="none" className="stroke-sky" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="62" cy="34" r="4" className="fill-brand-600" />
        </svg>
      )
  }
}

