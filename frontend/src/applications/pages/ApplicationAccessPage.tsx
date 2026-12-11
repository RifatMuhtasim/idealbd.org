import { AlertCircle, ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { LOGO_URL } from '../../brand'
import { Button } from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

type Props = {
  onLogin: (password: string) => Promise<void>
  submitting: boolean
  error: string | null
}

export default function ApplicationAccessPage({ onLogin, submitting, error }: Props) {
  useDocumentTitle('Admissions Access | Ideal Kindergarten School')

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const displayError = localError || error

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!password.trim()) {
      setLocalError('Please enter the access password.')
      return
    }
    setLocalError(null)
    try {
      await onLogin(password)
    } catch {
      // error state is handled by useApplicationAccess
    }
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-brand-50 px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="p-7 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <img
              src={LOGO_URL}
              alt="Ideal Kindergarten School"
              className="h-20 w-auto object-contain"
            />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
              <ShieldCheck aria-hidden className="h-3.5 w-3.5" />
              <span>Staff &amp; Administration</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-ink">
              Admission Applications
            </h1>
            <p className="mt-1.5 text-sm text-ink/70">
              Enter the shared password to view submitted student applications and documents.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="access-password" className="block text-sm font-semibold text-ink">
                Access Password
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-brand-500">
                  <Lock aria-hidden className="h-4 w-4" />
                </span>
                <input
                  id="access-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (localError) setLocalError(null)
                  }}
                  autoComplete="current-password"
                  autoFocus
                  placeholder="Enter password"
                  aria-invalid={Boolean(displayError)}
                  aria-describedby={displayError ? 'access-error' : undefined}
                  className="h-12 w-full rounded-xl border border-brand-200 bg-white pr-12 pl-10 text-base text-ink placeholder:text-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-1.5 my-auto flex h-9 w-9 items-center justify-center rounded-lg text-brand-600 transition-colors hover:bg-brand-50 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand-500"
                >
                  {showPassword ? <EyeOff aria-hidden className="h-4 w-4" /> : <Eye aria-hidden className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {displayError && (
              <div
                id="access-error"
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger/5 px-3.5 py-2.5 text-sm font-medium text-danger"
              >
                <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{displayError}</span>
              </div>
            )}

            <Button
              type="submit"
              block
              disabled={submitting}
              icon={<ArrowRight aria-hidden className="order-last h-4 w-4" />}
            >
              {submitting ? 'Verifying...' : 'Access Applications'}
            </Button>
          </form>

          <div className="mt-6 border-t border-brand-100 pt-4 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
            >
              Return to Ideal Kindergarten School website
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}

