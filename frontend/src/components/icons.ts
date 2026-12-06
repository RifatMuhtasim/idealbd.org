import {
  Apple,
  BookOpen,
  Bus,
  Camera,
  Clock,
  HeartHandshake,
  Library,
  Palette,
  School,
  ShieldCheck,
  Sprout,
  Star,
  Trees,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { IconId } from '../data/content'

/** Maps the icon ids used in content.ts to Lucide icons. */
export const ICONS: Record<IconId, LucideIcon> = {
  shield: ShieldCheck,
  heart: HeartHandshake,
  sprout: Sprout,
  book: BookOpen,
  palette: Palette,
  users: Users,
  camera: Camera,
  trees: Trees,
  library: Library,
  school: School,
  bus: Bus,
  apple: Apple,
  clock: Clock,
  star: Star,
}
