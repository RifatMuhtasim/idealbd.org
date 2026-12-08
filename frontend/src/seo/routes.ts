// Titles and descriptions for every public page, in one place. Used by the pages at runtime
// (src/hooks/useDocumentTitle.ts) and at build time by vite.config.ts, which writes a copy of
// index.html per route with the right <head>, so link previews and crawlers see the real page.
import { CLASS_IDS, type ClassId } from '../../shared/classes'
import { fill } from '../admission/lib/text'
import type { Content } from '../data/content'

export type RouteMeta = { title: string; description: string }

/** Paths with their own page. Each one gets a prerendered <head> and a sitemap entry. */
export const STATIC_ROUTES = [
  '/',
  '/about',
  '/classes',
  ...CLASS_IDS.map((id) => `/classes/${id}`),
  '/contact',
  '/admission',
  '/future-thinkers',
  '/future-thinkers/presentation',
] as const

export function classMeta(t: Content, id: ClassId): RouteMeta {
  const label = t.admissionFlow.classes[id].label
  const info = t.classes.classes[id]
  return {
    title: fill(t.meta.classTitle, { class: label }),
    description: fill(t.meta.classDescription, { class: label, age: info.age, description: info.description }),
  }
}

/** Meta for a path, or null for paths without a page of their own. */
export function routeMeta(t: Content, path: string): RouteMeta | null {
  const m = t.meta
  switch (path) {
    case '/':
      return { title: m.title, description: m.description }
    case '/about':
      return { title: m.aboutTitle, description: m.aboutDescription }
    case '/contact':
      return { title: m.contactTitle, description: m.contactDescription }
    case '/classes':
      return { title: m.classesTitle, description: m.classesDescription }
    case '/admission':
      return { title: m.admissionTitle, description: m.description }
    case '/future-thinkers':
      return { title: m.futureThinkersTitle, description: m.futureThinkersDescription }
    case '/future-thinkers/presentation':
      return { title: m.futureThinkersDeckTitle, description: m.futureThinkersDeckDescription }
  }
  const id = path.match(/^\/classes\/([^/]+)$/)?.[1]
  return id && (CLASS_IDS as readonly string[]).includes(id) ? classMeta(t, id as ClassId) : null
}
