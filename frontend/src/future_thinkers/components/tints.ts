import type { SlideTint } from '../slides'

/** Soft editorial tint classes for pillars and badges (text stays brand-700 or darker for AA contrast). */
export const TINTS: Record<SlideTint, { soft: string; ring: string; bar: string; stroke: string }> = {
  sky: { soft: 'bg-sky/10', ring: 'ring-sky/40', bar: 'bg-sky', stroke: 'text-sky' },
  leaf: { soft: 'bg-leaf-50', ring: 'ring-leaf/40', bar: 'bg-leaf', stroke: 'text-leaf' },
  sun: { soft: 'bg-sun/15', ring: 'ring-sun/50', bar: 'bg-sun', stroke: 'text-sun' },
  coral: { soft: 'bg-coral/10', ring: 'ring-coral/40', bar: 'bg-coral', stroke: 'text-coral' },
  accent: { soft: 'bg-accent-50', ring: 'ring-accent/40', bar: 'bg-accent', stroke: 'text-accent' },
}
