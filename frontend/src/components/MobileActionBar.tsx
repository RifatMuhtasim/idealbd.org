import { ArrowRight, Phone } from 'lucide-react'
import { SCHOOL } from '../data/content'
import { useInViewById } from '../hooks/useInView'
import { useLang } from '../lang-context'
import { ButtonLink } from './ui/Button'
import { cx } from './ui/cx'

/**
 * Sticky Call · Apply bar on phones (home page and class pages). Steps aside while the Admission
 * section is on screen. `applyTo` lets a class page open the form with its class already chosen.
 */
export default function MobileActionBar({ applyTo = '/admission' }: { applyTo?: string }) {
  const { t } = useLang()
  const hidden = useInViewById('admission')

  return (
    <>
      {/* Spacer so the bar never covers the end of the footer. */}
      <div aria-hidden className="h-[4.75rem] md:hidden" />
      <div
        role="region"
        aria-label={t.mobileBar.label}
        className={cx(
          'fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgb(34_35_43/0.35)] backdrop-blur transition-transform duration-300 md:hidden',
          hidden && 'pointer-events-none translate-y-full',
        )}
        aria-hidden={hidden || undefined}
        inert={hidden || undefined}
      >
        <div className="grid grid-cols-[auto_1fr] gap-3">
          <ButtonLink to={SCHOOL.phoneHref} variant="secondary" size="sm" icon={<Phone aria-hidden className="h-5 w-5" />}>
            {t.mobileBar.call}
          </ButtonLink>
          <ButtonLink to={applyTo} size="sm" wrap icon={<ArrowRight aria-hidden className="order-last h-5 w-5 shrink-0" />}>
            {t.mobileBar.apply}
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
