import type { PolicySlide } from '../slides'

/** Soft tint classes for each policy (backgrounds and accents only; text stays brand-700 or darker). */
export const TINTS: Record<PolicySlide['tint'], { soft: string; ring: string; bar: string }> = {
  sky: { soft: 'bg-sky/10', ring: 'ring-sky/40', bar: 'bg-sky' },
  leaf: { soft: 'bg-leaf-50', ring: 'ring-leaf/40', bar: 'bg-leaf' },
  sun: { soft: 'bg-sun/15', ring: 'ring-sun/50', bar: 'bg-sun' },
  coral: { soft: 'bg-coral/10', ring: 'ring-coral/40', bar: 'bg-coral' },
  accent: { soft: 'bg-accent-50', ring: 'ring-accent/40', bar: 'bg-accent' },
}
