export type UserRole = 
  | 'PLATFORM_ADMIN' 
  | 'REVIEWER' 
  | 'DATA_ENTRY' 
  | 'PREP_MANAGER' 
  | 'COMPANY_COORDINATOR' 
  | 'PHARMACY_ADMIN' 
  | 'EMPLOYEE';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
  department?: string;
  employeeId?: string;
}

export type MedicationStatus = 
  | 'pending_review' 
  | 'approved_by_reviewer' 
  | 'rejected_by_reviewer' 
  | 'dispensed_by_pharmacy' 
  | 'prepared_by_prep_manager' 
  | 'received_by_coordinator' 
  | 'completed';

export interface MedicationRequest {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  recipientName: string; // The patient (self or family member)
  relationship: 'Self' | 'Spouse' | 'Child' | 'Parent' | 'Other';
  medicationName: string;
  dosage: string;
  reason: string;
  priority: 'standard' | 'high' | 'urgent';
  tags?: string[];
  status: MedicationStatus;
  createdAt: string;
  submittedBy: string; // Creator's name
  notes?: string;      // Reviewer/Admin notes
  reviewerId?: string;
  pharmacyId?: string;
  prepManagerId?: string;
  coordinatorId?: string;
}

export interface ActivityLog {
  id: string;
  requestId: string;
  action: string;
  actorName: string;
  actorRole: UserRole;
  timestamp: string;
  details?: string;
}

export interface MockEmail {
  id: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  bodyEn: string;
  bodyAr: string;
  timestamp: string;
  medicationName: string;
  newStatus: MedicationStatus;
  statusText: string;
}

