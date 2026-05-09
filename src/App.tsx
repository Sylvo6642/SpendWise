import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from './providers/AuthProvider'
import { useProfile } from './providers/ProfileProvider'
import { Landing } from './pages/Landing'
import { Auth } from './pages/Auth'
import { Onboarding } from './pages/Onboarding'
import { AppShell } from './pages/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Expenses } from './pages/Expenses'
import { Categories } from './pages/Categories'
import { Settings } from './pages/Settings'
import { WarmSpinner } from './components/illustrations'
import type { ReactNode } from 'react'

function FullPageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <WarmSpinner className="w-8 h-8 text-amber-500" />
    </div>
  )
}

function PageWrap({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
      className="relative z-10"
    >
      {children}
    </motion.div>
  )
}

function Protected({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const { profile, loading: pLoading } = useProfile()
  if (loading || (user && pLoading && !profile)) return <FullPageLoader />
  if (!user) return <Navigate to="/" replace />
  if (profile && !profile.onboarded) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

function PublicOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const { profile } = useProfile()
  if (loading) return <FullPageLoader />
  if (user && profile?.onboarded) return <Navigate to="/app" replace />
  if (user && profile && !profile.onboarded) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname.split('/')[1] || '/'}>
        <Route
          path="/"
          element={
            <PublicOnly>
              <PageWrap><Landing /></PageWrap>
            </PublicOnly>
          }
        />
        <Route
          path="/auth"
          element={
            <PublicOnly>
              <PageWrap><Auth /></PageWrap>
            </PublicOnly>
          }
        />
        <Route
          path="/onboarding"
          element={
            <PageWrap><Onboarding /></PageWrap>
          }
        />
        <Route
          path="/app"
          element={
            <Protected>
              <AppShell />
            </Protected>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="categories" element={<Categories />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}
