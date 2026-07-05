import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Clock, CheckCircle2, Users, FileText, Shield } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { IntakeForm } from './IntakeForm'

export function LawFirmWebsite() {
  const { addClient, addActivity } = useAppStore()
  const [showForm, setShowForm] = useState(false)

  const handleClientSubmit = (data: any) => {
    const newClient = {
      id: Date.now().toString(),
      ...data,
      status: 'intake-started' as const,
      intakeProgress: 20,
      documents: [],
      createdAt: new Date().toISOString(),
      notes: `${data.caseType} case intake started`,
    }

    addClient(newClient)
    addActivity({
      id: Date.now().toString(),
      clientName: data.name,
      clientId: newClient.id,
      action: 'Intake Started',
      timestamp: new Date().toISOString(),
      details: `${data.caseType.toUpperCase()} case - ${data.name} registered`,
    })

    setShowForm(false)
    setTimeout(() => alert('✅ Intake started! Check admin dashboard.'), 500)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-700 to-purple-600 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="w-8 h-8" />
            <h1 className="text-3xl font-bold">LegalEdge LLP</h1>
          </div>
          <p className="text-purple-100">Expert Legal Solutions | Fast Client Onboarding</p>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Legal Services Made Simple</h2>
          <p className="text-xl text-purple-100 mb-8">
            Automated intake process. Zero paperwork. Everything online.
          </p>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-white text-purple-700 px-8 py-3 rounded-lg font-bold hover:bg-purple-50 transition"
          >
            Start Your Intake
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Practice Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Property Law', icon: Shield },
              { title: 'Family Law', icon: Users },
              { title: 'Corporate Law', icon: Briefcase },
              { title: 'Criminal Law', icon: FileText },
              { title: 'Litigation', icon: CheckCircle2 },
              { title: 'Documentation', icon: FileText },
            ].map((service, i) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-lg border border-slate-200 hover:shadow-lg transition"
                >
                  <Icon className="w-8 h-8 text-purple-600 mb-3" />
                  <h3 className="font-bold text-lg">{service.title}</h3>
                  <p className="text-slate-600 text-sm mt-2">Expert representation</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose LegalEdge?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: '24/7 Intake', desc: 'Start your case anytime' },
              { icon: FileText, title: 'Digital Documents', desc: 'No paperwork needed' },
              { icon: CheckCircle2, title: 'Fast Approval', desc: 'Same-day responses' },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="text-center">
                  <Icon className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Intake Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <IntakeForm onSubmit={handleClientSubmit} onClose={() => setShowForm(false)} />
          </motion.div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4 text-center">
        <p>© 2026 LegalEdge LLP. All rights reserved.</p>
      </footer>
    </div>
  )
}
