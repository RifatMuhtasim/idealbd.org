import { Phone, RotateCcw } from 'lucide-react'
import { Component, type ErrorInfo, type ReactNode } from 'react'
import { SCHOOL } from '../data/content'
import { useLang } from '../lang-context'
import { Button, ButtonLink } from './ui/Button'
import Container from './ui/Container'

function Fallback() {
  const { t } = useLang()
  return (
    <section role="alert" className="bg-brand-50">
      <Container className="flex min-h-[60svh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-h2 font-extrabold text-ink">{t.errorPage.title}</h1>
        <p className="mt-3 max-w-md text-ink/70">{t.errorPage.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={() => window.location.reload()} icon={<RotateCcw aria-hidden className="h-5 w-5" />}>
            {t.errorPage.reload}
          </Button>
          <ButtonLink to={SCHOOL.phoneHref} variant="secondary" icon={<Phone aria-hidden className="h-5 w-5" />}>
            {t.school.phone}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

type Props = { children: ReactNode }
type State = { failed: boolean }

/** Catches render errors in a page so the header, footer and phone number stay usable. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('page_render_failed', error, info.componentStack)
  }

  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}
