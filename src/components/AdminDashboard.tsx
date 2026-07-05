import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, TrendingUp, FileText, Clock, CheckCircle2, Trash2 } from 'lucide-react'
import { useAppStore } from '@/lib/store'

export function AdminDashboard() {
  const { clients, activities, updateClientStatus } = useAppStore()
  const [activeTab, setActiveTab] = useState<'overview' | 'clients' | 'activity'>('overview')

  const stats = {
    total: clients.length,
    approved: clients.filter((c) => c.status === 'approved').length,
    pending: clients.filter((c) => c.status !== 'approved' && c.status !== 'rejected').length,
    rejected: clients.filter((c) => c.status === 'rejected').length,
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">LegalEdge Intake Dashboard</h1>
          <p className="text-slate-600 mt-2">Client intake management & document tracking</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-slate-200">
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'clients', label: 'Clients', icon: '👥' },
            { id: 'activity', label: 'Activity', icon: '📝' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 font-medium transition ${
                activeTab === tab.id
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Clients', value: stats.total, icon: Users, color: 'purple' },
                { label: 'Approved', value: stats.approved, icon: CheckCircle2, color: 'green' },
                { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'orange' },
                { label: 'Rejected', value: stats.rejected, icon: TrendingUp, color: 'red' },
              ].map((stat, i) => {
                const Icon = stat.icon
                const colors = {
                  purple: 'bg-purple-50 text-purple-600',
                  green: 'bg-green-50 text-green-600',
                  orange: 'bg-orange-50 text-orange-600',
                  red: 'bg-red-50 text-red-600',
                }
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-6 rounded-lg ${colors[stat.color as keyof typeof colors]}`}
                  >
                    <Icon className="w-8 h-8 mb-2" />
                    <p className="text-sm opacity-75">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </motion.div>
                )
              })}
            </div>

            <div className="bg-white rounded-lg p-6 border border-slate-200">
              <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {activities.slice(0, 6).map((activity) => (
                  <div key={activity.id} className="flex gap-3 pb-3 border-b border-slate-100 last:border-0">
                    <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{activity.details}</p>
                      <p className="text-sm text-slate-500">
                        {activity.clientName} • {new Date(activity.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Clients */}
        {activeTab === 'clients' && (
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Contact</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Case Type</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Progress</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {clients.map((client) => (
                      <motion.tr
                        key={client.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-slate-200 hover:bg-slate-50"
                      >
                        <td className="px-6 py-4 font-medium text-slate-900">{client.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          <div>{client.email}</div>
                          <div className="text-xs text-slate-500">{client.phone}</div>
                        </td>
                        <td className="px-6 py-4 text-sm capitalize">{client.caseType}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-purple-600"
                                style={{ width: `${client.intakeProgress}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium">{client.intakeProgress}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={client.status}
                            onChange={(e) => updateClientStatus(client.id, e.target.value as any)}
                            className="text-sm px-2 py-1 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                          >
                            <option value="intake-started">Intake Started</option>
                            <option value="documents-pending">Documents Pending</option>
                            <option value="conflict-check">Conflict Check</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activity */}
        {activeTab === 'activity' && (
          <div className="space-y-4">
            <AnimatePresence>
              {activities.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white p-4 rounded-lg border border-slate-200 flex gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{activity.details}</p>
                    <p className="text-sm text-slate-600">{activity.clientName}</p>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">
                    {new Date(activity.timestamp).toLocaleString()}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
