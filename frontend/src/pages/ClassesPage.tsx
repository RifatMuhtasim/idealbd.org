import { Link } from 'react-router'
import { CLASS_IDS } from '../../shared/classes'
import Classes from '../components/Classes'
import PageCta from '../components/PageCta'
import PageHero from '../components/ui/PageHero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'

export default function ClassesPage() {
  const { t } = useLang()
  const p = t.pages.classes
  useDocumentTitle(t.meta.classesTitle, t.meta.classesDescription)

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: t.classes.eyebrow }]}>
        {/* Quick links straight to each class page. */}
        <ul className="mt-8 flex flex-wrap gap-2">
          {CLASS_IDS.map((id) => (
            <li key={id}>
              <Link
                to={`/classes/${id}`}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-700 hover:text-white hover:ring-brand-700 focus-visible:outline-3 focus-visible:outline-brand-500"
              >
                {t.admissionFlow.classes[id].label}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>
      <Classes showHeading={false} />
      <PageCta />
    </>
  )
}
