import { AlertCircle, ArrowLeft, FileSearch, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Button } from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import AddressInformation from '../components/AddressInformation'
import ApplicationDocuments from '../components/ApplicationDocuments'
import ApplicationMetadata from '../components/ApplicationMetadata'
import ApplicationProfileHeader from '../components/ApplicationProfileHeader'
import ImagePreviewModal from '../components/ImagePreviewModal'
import ParentInformation from '../components/ParentInformation'
import StudentInformation from '../components/StudentInformation'
import { useApplicationProfile } from '../hooks/useApplicationProfile'
import { photoEndpoint } from '../services/applicationsApi'

type Props = {
  token: string
  onUnauthorized: () => void
}

function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div className="skeleton h-10 w-44 animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-200" />
      <Card className="p-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="skeleton h-40 w-36 shrink-0 animate-[shimmer_1.6s_linear_infinite] rounded-2xl bg-brand-100" />
          <div className="flex-1 space-y-3">
            <div className="skeleton h-6 w-36 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100" />
            <div className="skeleton h-8 w-64 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100" />
            <div className="skeleton h-4 w-48 animate-[shimmer_1.6s_linear_infinite] rounded bg-brand-100" />
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="h-64 p-6">
          <div className="skeleton h-full w-full animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-100" />
        </Card>
        <Card className="h-64 p-6">
          <div className="skeleton h-full w-full animate-[shimmer_1.6s_linear_infinite] rounded-xl bg-brand-100" />
        </Card>
      </div>
    </div>
  )
}

export default function ApplicationProfilePage({ token, onUnauthorized }: Props) {
  const { id } = useParams<{ id: string }>()
  const { profile, loading, error, notFound, refresh } = useApplicationProfile(
    token,
    id,
    onUnauthorized,
  )
  const [photoPreviewOpen, setPhotoPreviewOpen] = useState(false)

  useDocumentTitle(
    profile
      ? `${profile.studentName}${profile.referenceNo ? ` (${profile.referenceNo})` : ''} | Ideal Kindergarten School`
      : 'Application Profile | Ideal Kindergarten School',
  )

  if (loading) {
    return <ProfileSkeleton />
  }

  if (notFound) {
    return (
      <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
          <FileSearch aria-hidden className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-display text-xl font-bold text-ink">Application Not Found</h1>
        <p className="mt-1.5 max-w-md text-sm text-ink/70">
          The requested application record could not be found or the link is invalid.
        </p>
        <Link
          to="/applications"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" />
          <span>Back to Applications</span>
        </Link>
      </Card>
    )
  }

  if (error || !profile) {
    return (
      <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-danger/10 text-danger">
          <AlertCircle aria-hidden className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-display text-xl font-bold text-ink">
          Unable to Load Application
        </h1>
        <p className="mt-1.5 max-w-md text-sm text-ink/70">
          {error ?? 'An unexpected error occurred.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/applications"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" />
            <span>Back to Applications</span>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={refresh}
            icon={<RefreshCw aria-hidden className="h-4 w-4" />}
          >
            Try Again
          </Button>
        </div>
      </Card>
    )
  }

  const slug = (profile.referenceNo || profile.studentName)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')

  return (
    <div className="space-y-6">
      <ApplicationProfileHeader
        profile={profile}
        token={token}
        onPreviewPhoto={() => setPhotoPreviewOpen(true)}
        onUnauthorized={onUnauthorized}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <StudentInformation profile={profile} />
        <ParentInformation profile={profile} />
        <AddressInformation profile={profile} />
        <ApplicationMetadata profile={profile} />
      </div>

      <ApplicationDocuments
        profile={profile}
        token={token}
        onUnauthorized={onUnauthorized}
      />

      {photoPreviewOpen && profile.hasPhoto && (
        <ImagePreviewModal
          token={token}
          src={photoEndpoint(profile.id)}
          title={`${profile.studentName} — Photograph`}
          filename={`${slug}-photo.${profile.photoExt || 'jpg'}`}
          onClose={() => setPhotoPreviewOpen(false)}
          onUnauthorized={onUnauthorized}
        />
      )}
    </div>
  )
}

