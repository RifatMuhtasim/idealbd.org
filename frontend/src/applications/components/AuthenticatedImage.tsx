import { User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cx } from '../../components/ui/cx'
import { fetchProtectedBlob } from '../services/applicationsApi'

type Props = {
  token: string
  src: string
  alt: string
  className?: string
  fallbackClassName?: string
  iconClassName?: string
  onUnauthorized?: () => void
  onLoaded?: (blobUrl: string) => void
}

type ImageState = {
  key: string
  blobUrl: string | null
  failed: boolean
}

export default function AuthenticatedImage({
  token,
  src,
  alt,
  className,
  fallbackClassName,
  iconClassName,
  onUnauthorized,
  onLoaded,
}: Props) {
  const requestKey = `${token}:${src}`
  const [state, setState] = useState<ImageState | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    let activeUrl: string | null = null

    fetchProtectedBlob(token, src, controller.signal)
      .then(({ blob }) => {
        activeUrl = URL.createObjectURL(blob)
        setState({ key: requestKey, blobUrl: activeUrl, failed: false })
        onLoaded?.(activeUrl)
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        if (err && typeof err === 'object' && 'status' in err && err.status === 401) {
          onUnauthorized?.()
          return
        }
        setState({ key: requestKey, blobUrl: null, failed: true })
      })

    return () => {
      controller.abort()
      if (activeUrl) URL.revokeObjectURL(activeUrl)
    }
  }, [token, src, requestKey, onUnauthorized, onLoaded])

  const current = state?.key === requestKey ? state : null
  if (!current) {
    return (
      <div
        className={cx(
          'skeleton animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-100',
          fallbackClassName,
        )}
        aria-hidden
      />
    )
  }

  if (current.failed || !current.blobUrl) {
    return (
      <div
        className={cx(
          'flex items-center justify-center rounded-xl bg-brand-100 text-brand-500',
          fallbackClassName,
        )}
        aria-label={alt}
      >
        <User aria-hidden className={cx('h-5 w-5', iconClassName)} />
      </div>
    )
  }

  return <img src={current.blobUrl} alt={alt} className={className} />
}
