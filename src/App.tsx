import { useState } from 'react'
import { AppStoreProvider } from '@/lib/store'
import { LawFirmWebsite } from '@/components/LawFirmWebsite'
import { AdminDashboard } from '@/components/AdminDashboard'
import { DemoBanner } from '@/components/DemoBanner'

function AppContent() {
  const [view, setView] = useState<'public' | 'admin'>('public')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <DemoBanner view={view} onViewChange={setView} />
      {view === 'public' ? <LawFirmWebsite /> : <AdminDashboard />}
    </div>
  )
}

export default function App() {
  return (
    <AppStoreProvider>
      <AppContent />
    </AppStoreProvider>
  )
}
