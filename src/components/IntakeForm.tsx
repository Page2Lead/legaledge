import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, X, Loader2 } from 'lucide-react'

interface IntakeFormProps {
  onSubmit: (data: any) => void
  onClose: () => void
}

export function IntakeForm({ onSubmit, onClose }: IntakeFormProps) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    caseType: 'civil',
  })

  const steps = [
    { num: 1, title: 'Personal Info' },
    { num: 2, title: 'Case Details' },
    { num: 3, title: 'Review' },
  ]

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    onSubmit(formData)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Client Intake Form</h2>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex gap-4 mb-4">
          {steps.map((s) => (
            <div key={s.num} className="flex-1">
              <div className={`h-2 rounded-full ${step >= s.num ? 'bg-purple-600' : 'bg-slate-200'}`} />
              <p className="text-xs font-medium mt-2 text-slate-600">{s.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="+91 98765 43210"
            />
          </div>
        </motion.div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Case Type *</label>
            <select
              value={formData.caseType}
              onChange={(e) => setFormData({ ...formData, caseType: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="civil">Civil</option>
              <option value="criminal">Criminal</option>
              <option value="corporate">Corporate</option>
              <option value="family">Family</option>
              <option value="property">Property</option>
            </select>
          </div>
          <p className="text-sm text-slate-600">Documents can be uploaded after intake approval.</p>
        </motion.div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-sm font-medium mb-4">Review Your Information:</p>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-slate-600">Name:</span> <span className="font-medium">{formData.name}</span>
              </div>
              <div>
                <span className="text-slate-600">Email:</span> <span className="font-medium">{formData.email}</span>
              </div>
              <div>
                <span className="text-slate-600">Phone:</span> <span className="font-medium">{formData.phone}</span>
              </div>
              <div>
                <span className="text-slate-600">Case Type:</span> <span className="font-medium uppercase">{formData.caseType}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-500">You'll receive updates via email and SMS.</p>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <button
            onClick={handlePrev}
            className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
          >
            Back
          </button>
        )}
        {step < 3 ? (
          <button
            onClick={handleNext}
            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:bg-slate-400 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Intake'
            )}
          </button>
        )}
      </div>
    </div>
  )
}
