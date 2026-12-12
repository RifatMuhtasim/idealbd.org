import type { SlideTint } from '../slides'

/** Soft editorial tint classes for pillars and badges (text stays brand-700 or darker for AA contrast). */
export const TINTS: Record<
  SlideTint,
  { soft: string; ring: string; bar: string; stroke: string; text: string; border: string }
> = {
  sky: {
    soft: 'bg-sky/12',
    ring: 'ring-sky/40',
    bar: 'bg-sky',
    stroke: 'text-sky',
    text: 'text-[#0c6282]',
    border: 'border-sky/35',
  },
  leaf: {
    soft: 'bg-leaf-50',
    ring: 'ring-leaf/40',
    bar: 'bg-leaf',
    stroke: 'text-leaf',
    text: 'text-leaf-700',
    border: 'border-leaf/35',
  },
  sun: {
    soft: 'bg-sun/18',
    ring: 'ring-sun/55',
    bar: 'bg-sun',
    stroke: 'text-sun',
    text: 'text-accent-800',
    border: 'border-sun/45',
  },
  coral: {
    soft: 'bg-coral/12',
    ring: 'ring-coral/40',
    bar: 'bg-coral',
    stroke: 'text-coral',
    text: 'text-[#a83232]',
    border: 'border-coral/35',
  },
  accent: {
    soft: 'bg-accent-50',
    ring: 'ring-accent/45',
    bar: 'bg-accent',
    stroke: 'text-accent',
    text: 'text-accent-800',
    border: 'border-accent/40',
  },
}
