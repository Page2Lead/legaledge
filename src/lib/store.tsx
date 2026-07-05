import React, { createContext, useContext, useState } from 'react'
import type { Client, ActivityLog } from '@/types'

interface AppStore {
  clients: Client[]
  activities: ActivityLog[]
  addClient: (client: Client) => void
  updateClientStatus: (clientId: string, status: Client['status']) => void
  addActivity: (activity: ActivityLog) => void
}

const StoreContext = createContext<AppStore | null>(null)

const seedClients: Client[] = [
  {
    id: '1',
    name: 'Rahul Malhotra',
    email: 'rahul@email.com',
    phone: '+91 98765 43210',
    caseType: 'property',
    status: 'documents-pending',
    intakeProgress: 65,
    documents: [
      { id: '1', name: 'ID Proof (Aadhar)', type: 'id-proof', uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), status: 'verified' },
      { id: '2', name: 'Property Deed', type: 'case-details', uploadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), status: 'received' },
    ],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Property dispute case. Waiting for financial documents.',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya@email.com',
    phone: '+91 87654 32109',
    caseType: 'family',
    status: 'conflict-check',
    intakeProgress: 80,
    documents: [
      { id: '3', name: 'ID Proof', type: 'id-proof', uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), status: 'verified' },
      { id: '4', name: 'Marriage Certificate', type: 'case-details', uploadedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), status: 'verified' },
      { id: '5', name: 'Bank Statements', type: 'financial', uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), status: 'received' },
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Family law case - running conflict check.',
  },
  {
    id: '3',
    name: 'Aditya Patel',
    email: 'aditya@email.com',
    phone: '+91 76543 21098',
    caseType: 'corporate',
    status: 'intake-started',
    intakeProgress: 20,
    documents: [
      { id: '6', name: 'ID Proof', type: 'id-proof', uploadedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), status: 'received' },
    ],
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    notes: 'New client - corporate law matter. Just started intake.',
  },
]

const seedActivities: ActivityLog[] = [
  {
    id: '1',
    clientName: 'Rahul Malhotra',
    clientId: '1',
    action: 'Intake Started',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Client registration completed',
  },
  {
    id: '2',
    clientName: 'Rahul Malhotra',
    clientId: '1',
    action: 'Document Uploaded',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Aadhar uploaded and verified',
  },
  {
    id: '3',
    clientName: 'Priya Sharma',
    clientId: '2',
    action: 'Conflict Check Started',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Automated conflict check running',
  },
  {
    id: '4',
    clientName: 'Aditya Patel',
    clientId: '3',
    action: 'Intake Started',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    details: 'New client registered',
  },
]

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useState<Client[]>(seedClients)
  const [activities, setActivities] = useState<ActivityLog[]>(seedActivities)

  const addClient = (client: Client) => {
    setClients((prev) => [client, ...prev])
  }

  const updateClientStatus = (clientId: string, status: Client['status']) => {
    setClients((prev) =>
      prev.map((c) => (c.id === clientId ? { ...c, status, intakeProgress: status === 'approved' ? 100 : c.intakeProgress } : c))
    )
  }

  const addActivity = (activity: ActivityLog) => {
    setActivities((prev) => [activity, ...prev])
  }

  const value: AppStore = {
    clients,
    activities,
    addClient,
    updateClientStatus,
    addActivity,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useAppStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useAppStore must be used within AppStoreProvider')
  }
  return context
}
