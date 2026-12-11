import { Check, Printer, RefreshCw, ScanLine } from 'lucide-react'
import { cx } from '../../components/ui/cx'
import type { AtomicStorySlide, WheelStep, WheelStepId } from '../slides'
import { AyaanAvatar } from './illustrations'
import { DeckIconBadge } from './SlideFrame'
import { TINTS } from './tints'

const CX = 180
const CY = 180
const RING_R = 132
const STEP_ANGLE_OFFSET = -90
const STEP_ARC_GAP_DEG = 20

type Point = { x: number; y: number }

/** Compute exact polar point on the circle for a given angle in degrees. */
function polarPoint(radius: number, angleDeg: number): Point {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: Number((CX + radius * Math.cos(rad)).toFixed(2)),
    y: Number((CY + radius * Math.sin(rad)).toFixed(2)),
  }
}

/** Build a clockwise SVG circular arc path between two angles. */
function clockwiseArc(radius: number, startDeg: number, endDeg: number): string {
  const start = polarPoint(radius, startDeg)
  const end = polarPoint(radius, endDeg)
  const sweep = (((endDeg - startDeg) % 360) + 360) % 360
  const largeArc = sweep > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

/**
 * Compact educational micro-visual inside each step row, illustrating the workflow
 * without real student data, ranking, or child smartphone usage.
 */
function StepMicroVisual({ id, label }: { id: WheelStepId; label: string }) {
  switch (id) {
    case 'teach':
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky/10 px-2 py-0.5 text-[11px] font-medium text-brand-900 ring-1 ring-sky/25">
          <svg viewBox="0 0 38 22" aria-hidden className="h-3.5 w-6 shrink-0">
            <rect x="1" y="2" width="24" height="16" rx="3" className="fill-brand-800" />
            <line x1="5" y1="7" x2="18" y2="7" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="5" y1="12" x2="14" y2="12" stroke="#ffc93c" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="32" cy="7" r="3.5" fill="#f6cfb2" stroke="#1d1e26" strokeWidth="1" />
            <path d="M27 19 C27 14, 37 14, 37 19 Z" className="fill-leaf-700" />
          </svg>
          <span className="truncate">{label}</span>
        </span>
      )
    case 'prepare':
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-leaf-50 px-2 py-0.5 text-[11px] font-medium text-ink/85 ring-1 ring-leaf/30">
          <span className="truncate">{label}</span>
          <Printer aria-hidden className="h-3 w-3 shrink-0 text-brand-700" />
        </span>
      )
    case 'print':
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-dashed border-accent/60 bg-sun/10 px-2 py-0.5 text-[11px] font-semibold text-brand-900">
          <span className="truncate">{label}</span>
          <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5 shrink-0 text-ink">
            <rect x="1" y="1" width="7" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="3" y="3" width="3" height="3" fill="currentColor" />
            <rect x="12" y="1" width="7" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="14" y="3" width="3" height="3" fill="currentColor" />
            <rect x="1" y="12" width="7" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="3" y="14" width="3" height="3" fill="currentColor" />
            <rect x="12" y="12" width="3" height="3" fill="currentColor" />
            <rect x="16" y="16" width="3" height="3" fill="currentColor" />
          </svg>
        </span>
      )
    case 'scan':
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-coral/10 px-2 py-0.5 text-[11px] font-medium text-brand-900 ring-1 ring-coral/30">
          <ScanLine aria-hidden className="h-3 w-3 shrink-0 text-danger" />
          <span className="truncate">{label}</span>
        </span>
      )
    case 'analyse':
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent-50 px-2 py-0.5 text-[11px] font-semibold text-accent-800 ring-1 ring-accent/40">
          <Check aria-hidden className="h-3 w-3 shrink-0 text-leaf-700" />
          <span className="truncate">{label}</span>
        </span>
      )
  }
}

function WheelStepRow({ step, index }: { step: WheelStep; index: number }) {
  const tint = TINTS[step.tint]
  return (
    <article
      style={{ ['--step-delay' as string]: `${index * 0.4}s` }}
      className="growth-step-card flex items-start gap-3 rounded-2xl border border-brand-200 bg-white px-3.5 py-2 transition-shadow"
    >
      <DeckIconBadge icon={step.icon} size="sm" className={cx('mt-0.5', tint.soft)} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cx(
                'inline-flex h-5 shrink-0 items-center justify-center rounded-md px-1.5 font-display text-[11px] font-extrabold text-ink tabular-nums ring-1',
                tint.soft,
                tint.ring,
              )}
            >
              {step.number}
            </span>
            <h2 className="font-display text-sm leading-snug font-bold text-ink">{step.title}</h2>
          </div>
          <StepMicroVisual id={step.id} label={step.vignetteLabel} />
        </div>
        <p className="mt-0.5 text-xs leading-[1.35] text-ink/85">{step.ayaanStory}</p>
      </div>
    </article>
  )
}

/** Central animated SVG wheel with polar-positioned titled nodes, clockwise arrows, and 1% Growth core. */
function CircularWheelCore({ slide, className }: { slide: AtomicStorySlide; className?: string }) {
  const circumference = Number((2 * Math.PI * RING_R).toFixed(1))

  return (
    <div className={cx('flex flex-col items-center', className)}>
      <div className="relative aspect-square w-full select-none">
        {/* Animated expanding wheel container (CSS transform only — zero layout shift) */}
        <div className="growth-wheel-breathe relative h-full w-full">
          <svg
            viewBox="0 0 360 360"
            role="img"
            aria-label={`${slide.title}: ${slide.loopChain.join(' → ')}`}
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="wheel-trace-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4cc9f0" />
                <stop offset="50%" stopColor="#52b788" />
                <stop offset="100%" stopColor="#e0a93b" />
              </linearGradient>
              <marker id="arrow-cw" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="fill-brand-600" />
              </marker>
              <marker id="arrow-return" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" className="fill-accent" />
              </marker>
            </defs>

            {/* Expanding concentric outer growth halos */}
            <circle
              cx={CX}
              cy={CY}
              r={RING_R + 24}
              fill="none"
              className="growth-ring-expand stroke-accent/35"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <circle
              cx={CX}
              cy={CY}
              r={RING_R + 12}
              fill="none"
              className="growth-ring-expand stroke-leaf/30"
              style={{ animationDelay: '0.25s' }}
              strokeWidth="1.5"
            />

            {/* Subtle continuous track underneath */}
            <circle cx={CX} cy={CY} r={RING_R} fill="none" className="stroke-brand-200/80" strokeWidth="2.5" strokeDasharray="5 5" />

            {/* Smooth clockwise progress highlight */}
            <circle
              cx={CX}
              cy={CY}
              r={RING_R}
              fill="none"
              stroke="url(#wheel-trace-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ ['--wheel-circ' as string]: String(circumference) }}
              className="growth-path-trace"
            />

            {/* Five clockwise curved segment arrows (Step 5 -> Step 1 emphasized as continuous loop return) */}
            {slide.steps.map((_, i) => {
              const startAngle = STEP_ANGLE_OFFSET + i * 72 + STEP_ARC_GAP_DEG
              const endAngle = STEP_ANGLE_OFFSET + (i + 1) * 72 - STEP_ARC_GAP_DEG
              const isReturn = i === 4
              return (
                <path
                  key={i}
                  d={clockwiseArc(RING_R, startAngle, endAngle)}
                  fill="none"
                  strokeWidth={isReturn ? '3.4' : '2.2'}
                  strokeLinecap="round"
                  markerEnd={isReturn ? 'url(#arrow-return)' : 'url(#arrow-cw)'}
                  className={isReturn ? 'growth-return-glow stroke-accent' : 'stroke-brand-500/80'}
                />
              )
            })}
          </svg>

          {/* Five evenly distributed titled step pills positioned by polar math around the ring */}
          {slide.steps.map((step, i) => {
            const angle = STEP_ANGLE_OFFSET + i * 72
            const pos = polarPoint(RING_R + 4, angle)
            const tint = TINTS[step.tint]
            return (
              <div
                key={step.id}
                style={{
                  left: `${(pos.x / 360) * 100}%`,
                  top: `${(pos.y / 360) * 100}%`,
                }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  style={{ ['--step-delay' as string]: `${i * 0.4}s` }}
                  className={cx(
                    'growth-step-badge flex items-center gap-1.5 rounded-2xl bg-white py-1 pr-2.5 pl-1 shadow-sm ring-1.5',
                    tint.ring,
                  )}
                >
                  <span
                    className={cx(
                      'inline-flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full font-display text-[10px] font-extrabold text-ink tabular-nums',
                      tint.soft,
                    )}
                  >
                    {step.number}
                  </span>
                  <span className="max-w-[96px] font-display text-[10px] leading-[1.15] font-bold text-ink">
                    {step.tag}
                  </span>
                </div>
              </div>
            )
          })}

          {/* Centre focal element: 1% GROWTH (no Ayaan class name) */}
          <div className="growth-core-pulse absolute top-1/2 left-1/2 z-10 flex h-[43%] w-[43%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white p-2 text-center ring-2 ring-accent/70">
            <p className="font-display text-[1.9rem] leading-none font-extrabold text-ink @4xl:text-[2.15rem]">
              {slide.center.percent}
            </p>
            <p className="mt-1 text-[10px] font-extrabold tracking-[0.16em] text-accent-800 uppercase">
              {slide.center.growthLabel}
            </p>
            <p className="mt-1 max-w-[120px] text-[9px] leading-[1.25] font-semibold text-brand-700">
              {slide.center.support}
            </p>
          </div>

          {/* Continuous return indicator between Step 05 and Step 01 */}
          <span className="growth-return-glow absolute top-1 left-0 inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-bold text-accent-800 shadow-xs ring-1 ring-accent/50">
            <RefreshCw aria-hidden className="h-2.5 w-2.5" />
            <span>{slide.repeatLabel}</span>
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Slide 5 — The 1% Growth Wheel (Ayaan's continuous learning journey).
 * Left side: prominent animated 1% Growth Wheel with step titles on every node.
 * Right side: detailed Ayaan story descriptions for each of the five steps.
 */
export function GrowthWheel({ slide }: { slide: AtomicStorySlide }) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-2.5">
      {/* Top story context bar with Ayaan */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <AyaanAvatar size={34} />
          <p className="text-sm leading-snug text-ink/85 @4xl:text-[15px]">{slide.subtitle}</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-sun/20 px-3 py-0.5 text-xs font-semibold text-accent-800 ring-1 ring-sun/50">
          {slide.illustrativeLabel}
        </span>
      </div>

      {/* Main 2-column composition: Growth Wheel on Left, Descriptions on Right */}
      <div className="grid items-center gap-5 @4xl:grid-cols-[410px_1fr] @4xl:gap-6">
        <div className="flex justify-center px-6 py-2 @4xl:px-4">
          <CircularWheelCore slide={slide} className="w-full max-w-[300px] sm:max-w-[330px] @4xl:max-w-[348px]" />
        </div>

        <div className="flex flex-col gap-2">
          {slide.steps.map((step, i) => (
            <WheelStepRow key={step.id} step={step} index={i} />
          ))}
        </div>
      </div>

      {/* Continuous loop summary & non-guarantee philosophy note */}
      <div className="flex flex-col gap-1.5 rounded-2xl bg-brand-50/85 px-3.5 py-1.5 ring-1 ring-brand-200/85 @4xl:flex-row @4xl:items-center @4xl:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] leading-snug font-medium text-ink/90">{slide.loopSummary}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-bold text-brand-700">
            {slide.loopChain.map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-1.5">
                <span className={idx === slide.loopChain.length - 1 ? 'text-accent-800' : undefined}>{item}</span>
                {idx < slide.loopChain.length - 1 && <span aria-hidden>→</span>}
              </span>
            ))}
          </p>
        </div>
        <p className="shrink-0 rounded-xl bg-white px-2.5 py-1 text-[11px] leading-snug font-semibold text-brand-700 ring-1 ring-brand-200 @4xl:max-w-56">
          {slide.center.philosophyNote}
        </p>
      </div>
    </div>
  )
}
