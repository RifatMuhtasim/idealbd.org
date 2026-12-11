import { ExternalLink, Lock } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { LOGO_MARK_1X, LOGO_MARK_2X } from '../../brand'
import { Button } from '../../components/ui/Button'
import Container from '../../components/ui/Container'

type Props = {
  onLogout: () => void
  children: ReactNode
}

export default function AdminShell({ onLogout, children }: Props) {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <div className="min-h-svh bg-brand-50 text-ink">
      <header className="sticky top-0 z-30 border-b border-brand-200 bg-white/95 backdrop-blur print:hidden">
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/applications" className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500">
              <img
                src={LOGO_MARK_1X}
                srcSet={`${LOGO_MARK_1X} 1x, ${LOGO_MARK_2X} 2x`}
                alt="Ideal Kindergarten School"
                width={38}
                height={38}
                className="h-9.5 w-9.5 rounded-full object-contain"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold leading-tight text-ink">
                  Ideal Kindergarten School
                </p>
                <p className="truncate text-xs font-medium text-ink/60">Admissions Management</p>
              </div>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 sm:inline-flex"
            >
              <span>Public Site</span>
              <ExternalLink aria-hidden className="h-3.5 w-3.5" />
            </Link>
            <Button
              variant="secondary"
              size="sm"
              onClick={onLogout}
              icon={<Lock aria-hidden className="h-4 w-4" />}
            >
              Lock Access
            </Button>
          </div>
        </Container>
      </header>

      <main className="py-6 sm:py-8 print:py-0">
        <Container>{children}</Container>
      </main>
    </div>
  )
}

