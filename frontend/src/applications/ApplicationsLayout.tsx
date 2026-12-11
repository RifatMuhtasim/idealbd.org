import { Navigate, Route, Routes } from 'react-router'
import AdminShell from './components/AdminShell'
import { useApplicationAccess } from './hooks/useApplicationAccess'
import ApplicationAccessPage from './pages/ApplicationAccessPage'
import ApplicationListPage from './pages/ApplicationListPage'
import ApplicationProfilePage from './pages/ApplicationProfilePage'

export default function ApplicationsLayout() {
  const {
    status,
    token,
    error,
    submitting,
    login,
    logout,
    handleUnauthorized,
  } = useApplicationAccess()

  if (status === 'checking') {
    return (
      <div className="flex min-h-svh items-center justify-center bg-brand-50 px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-brand-200 border-t-brand-700" />
          <p className="text-sm font-medium text-ink/70">Verifying access...</p>
        </div>
      </div>
    )
  }

  if (status !== 'authenticated' || !token) {
    return (
      <ApplicationAccessPage
        onLogin={login}
        submitting={submitting}
        error={error}
      />
    )
  }

  return (
    <AdminShell onLogout={logout}>
      <Routes>
        <Route
          index
          element={<ApplicationListPage token={token} onUnauthorized={handleUnauthorized} />}
        />
        <Route
          path=":id"
          element={<ApplicationProfilePage token={token} onUnauthorized={handleUnauthorized} />}
        />
        <Route path="*" element={<Navigate to="/applications" replace />} />
      </Routes>
    </AdminShell>
  )
}
