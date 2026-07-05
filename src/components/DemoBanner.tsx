import { AlertCircle, Eye, Settings } from 'lucide-react'

interface DemoBannerProps {
  view: 'public' | 'admin'
  onViewChange: (view: 'public' | 'admin') => void
}

export function DemoBanner({ view, onViewChange }: DemoBannerProps) {
  return (
    <div className="sticky top-0 z-50 bg-purple-600 text-white px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm font-medium">
            LegalEdge — Automated Client Intake System Demo
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onViewChange('public')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              view === 'public'
                ? 'bg-white text-purple-600'
                : 'bg-purple-700 hover:bg-purple-500'
            }`}
          >
            <Eye className="w-4 h-4 inline mr-1" />
            Public
          </button>
          <button
            onClick={() => onViewChange('admin')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              view === 'admin'
                ? 'bg-white text-purple-600'
                : 'bg-purple-700 hover:bg-purple-500'
            }`}
          >
            <Settings className="w-4 h-4 inline mr-1" />
            Admin
          </button>
        </div>
      </div>
    </div>
  )
}
