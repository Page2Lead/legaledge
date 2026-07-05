export interface Client {
  id: string
  name: string
  email: string
  phone: string
  caseType: 'civil' | 'criminal' | 'corporate' | 'family' | 'property'
  status: 'intake-started' | 'documents-pending' | 'conflict-check' | 'approved' | 'rejected'
  intakeProgress: number
  documents: Document[]
  createdAt: string
  notes: string
}

export interface Document {
  id: string
  name: string
  type: 'id-proof' | 'case-details' | 'previous-docs' | 'financial' | 'other'
  uploadedAt: string
  status: 'pending' | 'received' | 'verified'
}

export interface IntakeStep {
  id: number
  title: string
  description: string
  completed: boolean
}

export interface ActivityLog {
  id: string
  clientName: string
  clientId: string
  action: string
  timestamp: string
  details: string
}
