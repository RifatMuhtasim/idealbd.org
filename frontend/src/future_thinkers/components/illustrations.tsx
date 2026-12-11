import { cx } from '../../components/ui/cx'
import type { CoverSlide, PillarItem } from '../slides'

/**
 * Shared Ayaan character portrait used across slides so the child stays visually consistent
 * (warm hair sweep, collared white school shirt with slate vest/trim).
 */
export function AyaanAvatar({ className, size = 48 }: { className?: string; size?: number }) {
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

/** Slide 1 & Page Hero: Einzo = Einstein × Picasso Venn illustration with subtle floating motion. */
export function EinzoDiagram({ venn, className }: { venn: CoverSlide['venn']; className?: string }) {
  return (
    <div className={cx('relative mx-auto w-full max-w-[440px]', className)}>
      <svg
        viewBox="0 0 460 330"
        role="img"
        aria-label={`${venn.science} × ${venn.art} = ${venn.center}`}
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id="einzo-sky" cx="35%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#4cc9f0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#4cc9f0" stopOpacity="0.08" />
          </radialGradient>
          <radialGradient id="einzo-coral" cx="65%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#ff6b6b" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffc93c" stopOpacity="0.1" />
          </radialGradient>
        </defs>

        {/* Subtle orbit halo */}
        <circle cx="230" cy="145" r="142" fill="none" className="stroke-brand-200" strokeDasharray="4 6" strokeWidth="1.2" />

        {/* Left circle: Scientist */}
        <g className="animate-einzo-float-a">
          <circle cx="164" cy="145" r="112" fill="url(#einzo-sky)" className="stroke-sky" strokeWidth="2.2" />
          <g className="stroke-brand-800" fill="none" strokeWidth="2" transform="translate(106 145)">
            <ellipse cx="0" cy="0" rx="28" ry="10.5" />
            <ellipse cx="0" cy="0" rx="28" ry="10.5" transform="rotate(60)" />
            <ellipse cx="0" cy="0" rx="28" ry="10.5" transform="rotate(-60)" />
            <circle cx="0" cy="0" r="4" className="fill-brand-800" />
          </g>
          {/* Small question spark */}
          <circle cx="128" cy="84" r="4" className="fill-sky" />
          <circle cx="94" cy="100" r="2.5" className="fill-brand-500" />
        </g>

        {/* Right circle: Artist */}
        <g className="animate-einzo-float-b">
          <circle cx="296" cy="145" r="112" fill="url(#einzo-coral)" className="stroke-coral" strokeWidth="2.2" />
          <g transform="translate(352 145)">
            <path d="M-24 14 C -10 -14, 10 18, 24 -12" className="stroke-brand-800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <circle cx="-16" cy="-16" r="5" className="fill-sun" />
            <circle cx="0" cy="-22" r="5" className="fill-coral" />
            <circle cx="16" cy="-16" r="5" className="fill-leaf" />
          </g>
          <path
            d="M332 82 L335 89 L342 92 L335 95 L332 102 L329 95 L322 92 L329 89 Z"
            className="fill-accent"
          />
        </g>

        {/* Center intersection medallion */}
        <circle cx="230" cy="145" r="46" className="fill-white stroke-brand-700" strokeWidth="2.4" />
        <circle cx="230" cy="145" r="39" fill="none" className="stroke-accent/70" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="230" y="152" textAnchor="middle" className="fill-ink font-display text-[21px] font-extrabold">
          {venn.center}
        </text>
      </svg>

      {/* HTML labels below so both English and Bangla wrap cleanly without clipping */}
      <div className="mt-1 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-sky/10 px-3 py-1.5 ring-1 ring-sky/30">
          <p className="text-sm font-semibold text-brand-900">{venn.science}</p>
        </div>
        <div className="rounded-xl bg-coral/10 px-3 py-1.5 ring-1 ring-coral/30">
          <p className="text-sm font-semibold text-brand-900">{venn.art}</p>
        </div>
      </div>
    </div>
  )
}

/** Slide 2: Warm, empathetic primary classroom scene (1 teacher with learners at different paces). */
export function ClassroomChallengeSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 270"
      aria-hidden
      className={cx('h-auto w-full', className)}
    >
      {/* Classroom wall & warm sunlit window */}
      <rect x="8" y="8" width="404" height="254" rx="22" className="fill-surface stroke-brand-200" strokeWidth="1.5" />
      <rect x="28" y="24" width="64" height="72" rx="10" className="fill-sky/15 stroke-brand-300" strokeWidth="1.5" />
      <line x1="60" y1="24" x2="60" y2="96" className="stroke-brand-200" strokeWidth="1.2" />
      <line x1="28" y1="60" x2="92" y2="60" className="stroke-brand-200" strokeWidth="1.2" />

      {/* Chalkboard / whiteboard */}
      <rect x="114" y="24" width="212" height="84" rx="10" className="fill-brand-800 stroke-brand-700" strokeWidth="2" />
      <line x1="134" y1="50" x2="220" y2="50" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
      <line x1="134" y1="68" x2="196" y2="68" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="242" y="42" width="62" height="44" rx="6" fill="none" stroke="#ffc93c" strokeOpacity="0.75" strokeWidth="2" />
      <path d="M254 72 L268 56 L280 68 L294 52" fill="none" stroke="#52b788" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Caring teacher at front */}
      <g transform="translate(348 76)">
        <path d="M-18 52 C-16 32, -8 26, 0 26 C8 26, 16 32, 18 52 Z" className="fill-leaf-700" />
        <circle cx="0" cy="14" r="11" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-11 12 C-10 3, 10 3, 11 12 C6 8, -6 8, -11 12 Z" fill="#1d1e26" />
        <circle cx="-3.5" cy="14" r="1.2" fill="#1d1e26" />
        <circle cx="3.5" cy="14" r="1.2" fill="#1d1e26" />
        <path d="M-3 18.5 Q0 21 3 18.5" fill="none" stroke="#1d1e26" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Floor band */}
      <rect x="10" y="220" width="400" height="40" rx="14" className="fill-brand-50" />

      {/* Desk 1 (Left): Eager learner raising hand */}
      <g transform="translate(86 154)">
        <circle cx="0" cy="6" r="12" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-12 5 C-11 -6, 11 -6, 12 5 Z" fill="#1d1e26" />
        {/* Raised hand */}
        <path d="M13 18 L22 -6" stroke="#f6cfb2" strokeWidth="5" strokeLinecap="round" />
        <path d="M-16 36 C-15 22, 15 22, 16 36 Z" className="fill-sky" />
        <rect x="-32" y="34" width="64" height="10" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        {/* Thought badge: ! */}
        <circle cx="24" cy="-22" r="11" className="fill-leaf-50 stroke-leaf" strokeWidth="1.4" />
        <text x="24" y="-18" textAnchor="middle" className="fill-leaf-700 text-[12px] font-bold">!</text>
      </g>

      {/* Desk 2 (Middle): Ayaan thinking quietly */}
      <g transform="translate(210 156)">
        <circle cx="0" cy="6" r="12" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-12 5 C-11 -6, 11 -6, 12 5 C8 1, -4 1, -12 5 Z" fill="#1d1e26" />
        <path d="M-16 36 C-15 22, 15 22, 16 36 Z" className="fill-brand-700" />
        <rect x="-34" y="34" width="68" height="10" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        <rect x="-14" y="29" width="28" height="6" rx="2" className="fill-white stroke-brand-400" strokeWidth="1" />
        {/* Question bubble */}
        <circle cx="22" cy="-20" r="12" className="fill-accent-50 stroke-accent" strokeWidth="1.4" />
        <text x="22" y="-16" textAnchor="middle" className="fill-accent-800 text-[13px] font-bold">?</text>
      </g>

      {/* Desk 3 (Right): Creative learner */}
      <g transform="translate(332 156)">
        <circle cx="0" cy="6" r="12" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-13 6 C-12 -7, 12 -7, 13 6 Z" fill="#1d1e26" />
        <circle cx="-12" cy="10" r="4" fill="#1d1e26" />
        <path d="M-16 36 C-15 22, 15 22, 16 36 Z" className="fill-coral/80" />
        <rect x="-32" y="34" width="64" height="10" rx="4" className="fill-accent/60 stroke-brand-700" strokeWidth="1.4" />
        {/* Sparkle bubble */}
        <circle cx="-22" cy="-20" r="11" className="fill-coral/15 stroke-coral" strokeWidth="1.4" />
        <path d="M-22 -26 L-20 -21 L-15 -19 L-20 -17 L-22 -12 L-24 -17 L-29 -19 L-24 -21 Z" className="fill-coral" />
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
    <svg viewBox="0 0 380 330" aria-hidden className={cx('h-auto w-full max-w-[360px]', className)}>
      {/* Circular flow ring */}
      <circle
        cx="190"
        cy="168"
        r="108"
        fill="none"
        className="stroke-brand-200"
        strokeWidth="3"
        strokeDasharray="8 6"
      />
      {/* Directional arcs */}
      <path d="M225 65 A108 108 0 0 1 294 198" fill="none" className="stroke-sky" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M276 238 A108 108 0 0 1 104 238" fill="none" className="stroke-leaf" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M86 198 A108 108 0 0 1 155 65" fill="none" className="stroke-accent" strokeWidth="3.5" strokeLinecap="round" />

      {/* Center Teacher Hub */}
      <circle cx="190" cy="168" r="56" className="fill-brand-50 stroke-brand-700" strokeWidth="2.2" />
      <circle cx="190" cy="168" r="48" className="fill-white" />
      <g transform="translate(190 156)">
        <circle cx="0" cy="-8" r="9" fill="#f3c6a5" stroke="#1d1e26" strokeWidth="1.5" />
        <path d="M-9 -9 C-8 -18, 8 -18, 9 -9 Z" fill="#1d1e26" />
        <path d="M-15 16 C-14 4, 14 4, 15 16 Z" className="fill-brand-700" />
      </g>
      <text x="190" y="196" textAnchor="middle" className="fill-brand-900 font-display text-[11px] font-bold">
        {centerLabel}
      </text>

      {/* Node 1 Top: Paper & Play */}
      <g transform="translate(190 48)">
        <rect x="-74" y="-22" width="148" height="44" rx="22" className="fill-white stroke-sky" strokeWidth="2" />
        <circle cx="-50" cy="0" r="14" className="fill-sky/15" />
        <rect x="-56" y="-6" width="12" height="13" rx="2" className="fill-white stroke-brand-800" strokeWidth="1.5" />
        <line x1="-53" y1="-2" x2="-47" y2="-2" className="stroke-brand-700" strokeWidth="1.3" />
        <line x1="-53" y1="2" x2="-47" y2="2" className="stroke-brand-700" strokeWidth="1.3" />
        <text x="8" y="4" textAnchor="middle" className="fill-ink font-display text-[12px] font-bold">
          {labels[0]}
        </text>
      </g>

      {/* Node 2 Bottom-Right: Teacher Review */}
      <g transform="translate(292 252)">
        <rect x="-78" y="-22" width="156" height="44" rx="22" className="fill-white stroke-leaf" strokeWidth="2" />
        <circle cx="-54" cy="0" r="14" className="fill-leaf-50" />
        <path d="M-59 0 L-55 4 L-48 -4" fill="none" className="stroke-leaf-700" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="8" y="4" textAnchor="middle" className="fill-ink font-display text-[12px] font-bold">
          {labels[1]}
        </text>
      </g>

      {/* Node 3 Bottom-Left: Next Step */}
      <g transform="translate(88 252)">
        <rect x="-78" y="-22" width="156" height="44" rx="22" className="fill-white stroke-accent" strokeWidth="2" />
        <circle cx="-54" cy="0" r="14" className="fill-accent-50" />
        <circle cx="-54" cy="0" r="5" className="fill-accent" />
        <text x="8" y="4" textAnchor="middle" className="fill-ink font-display text-[12px] font-bold">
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
        {/* Ayaan */}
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

