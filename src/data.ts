import { MedicationRequest, UserProfile, ActivityLog } from './types';

export const GOOGLE_PROFILES: UserProfile[] = [
  {
    id: 'g-admin-1',
    name: 'Arthur Vance',
    email: 'arthur.vance@enterprise-platform.com',
    role: 'PLATFORM_ADMIN',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-reviewer-1',
    name: 'Dr. Beatrice Cole',
    email: 'b.cole@medical-review.org',
    role: 'REVIEWER',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-data-1',
    name: 'Clara Higgins',
    email: 'clara.higgins@ops-team.com',
    role: 'DATA_ENTRY',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-prep-1',
    name: 'Damian Drake',
    email: 'damian.drake@fulfillment-hub.com',
    role: 'PREP_MANAGER',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-coord-1',
    name: 'Elias Sterling',
    email: 'elias.sterling@ground-logistics.com',
    role: 'COMPANY_COORDINATOR',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-pharmacy-1',
    name: 'Pharm. Fiona Frost',
    email: 'fiona.frost@central-pharmacy.com',
    role: 'PHARMACY_ADMIN',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'g-employee-1',
    name: 'Gerald Green',
    email: 'gerald.green@creative-design.com',
    role: 'EMPLOYEE',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    department: 'Engineering',
    employeeId: 'EMP-4820'
  }
];

export const INITIAL_REQUESTS: MedicationRequest[] = [
  {
    id: 'REQ-10023',
    employeeName: 'Gerald Green',
    employeeId: 'EMP-4820',
    department: 'Engineering',
    recipientName: 'Gerald Green',
    relationship: 'Self',
    medicationName: 'Albuterol Inhaler',
    dosage: '90mcg - 2 puffs as needed for asthma relief',
    reason: 'Suffering from sudden exercise-induced bronchial spasms during high-activity days. Requesting reserve backup to store in office drawer.',
    priority: 'high',
    tags: ['Routine'],
    status: 'pending_review',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    submittedBy: 'Gerald Green'
  },
  {
    id: 'REQ-10022',
    employeeName: 'Gerald Green',
    employeeId: 'EMP-4820',
    department: 'Engineering',
    recipientName: 'Leo Green',
    relationship: 'Child',
    medicationName: 'Amoxicillin Suspensory',
    dosage: '250mg/5mL - 1.5 tsp twice daily',
    reason: 'Pediatric ear infection diagnosis. Requesting central dispatch pickup so I do not have to leave office mid-day during product launch.',
    priority: 'urgent',
    tags: ['Urgent'],
    status: 'completed',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    submittedBy: 'Gerald Green',
    notes: 'Urgent dispensation authorized. Delivered directly to Desk Section 4B.'
  },
  {
    id: 'REQ-10021',
    employeeName: 'Sarah Jenkins',
    employeeId: 'EMP-4029',
    department: 'Operations',
    recipientName: 'Sarah Jenkins',
    relationship: 'Self',
    medicationName: 'Diphenhydramine (Benadryl)',
    dosage: '25mg tablets as needed before sleep',
    reason: 'Severe pollen allergies interfering with operational tasks and causing sleep deprivation.',
    priority: 'standard',
    tags: ['Routine'],
    status: 'approved_by_reviewer',
    createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(), // 20 hours ago
    submittedBy: 'Sarah Jenkins',
    notes: 'Clinical need validated. Forwarded to Pharmacy Admin.'
  },
  {
    id: 'REQ-10020',
    employeeName: 'Michael Chen',
    employeeId: 'EMP-3158',
    department: 'Engineering',
    recipientName: 'Linda Chen',
    relationship: 'Spouse',
    medicationName: 'Lisinopril',
    dosage: '10mg once daily in the morning',
    reason: 'Maintenance cardiovascular treatment for blood pressure management. Standard refill dispatch.',
    priority: 'standard',
    tags: ['Maintenance'],
    status: 'dispensed_by_pharmacy',
    createdAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    submittedBy: 'Michael Chen',
    notes: 'Dispensed at local pharmacy hub. Forwarding to logistics packing hub.'
  },
  {
    id: 'REQ-10019',
    employeeName: 'Elena Rostova',
    employeeId: 'EMP-2940',
    department: 'Human Resources',
    recipientName: 'Elena Rostova',
    relationship: 'Self',
    medicationName: 'Ibuprofen (Advil)',
    dosage: '400mg every 6 hours',
    reason: 'Persistent lumbar strain following long sedentary operational hours. Essential therapeutic self-care relief request.',
    priority: 'standard',
    tags: ['Routine'],
    status: 'prepared_by_prep_manager',
    createdAt: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString(),
    submittedBy: 'Elena Rostova',
    notes: 'Medications boxed, labeled, and shipped to Company Coordinator Desk.'
  },
  {
    id: 'REQ-10018',
    employeeName: 'David Mercer',
    employeeId: 'EMP-9821',
    department: 'Finance',
    recipientName: 'Thomas Mercer',
    relationship: 'Parent',
    medicationName: 'Metformin',
    dosage: '500mg - twice daily with meals',
    reason: 'Refill of necessary diabetic regulation medicines. Elderly parent staying with employee.',
    priority: 'high',
    tags: ['Maintenance'],
    status: 'received_by_coordinator',
    createdAt: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000).toISOString(),
    submittedBy: 'David Mercer',
    notes: 'Arrived at Main Building Floor 1. Coordinator ready for handover.'
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'LOG-001',
    requestId: 'REQ-10023',
    action: 'SUBMIT_REQUEST',
    actorName: 'Gerald Green',
    actorRole: 'EMPLOYEE',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    details: 'Submitted request for Albuterol Inhaler (Self)'
  },
  {
    id: 'LOG-002',
    requestId: 'REQ-10018',
    action: 'RECEIVE_FOR_LOGISTICS',
    actorName: 'Elias Sterling',
    actorRole: 'COMPANY_COORDINATOR',
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    details: 'Acknowledged package receipt on-ground at office building mailroom'
  }
];

export const POPULAR_MEDICATIONS = [
  { name: 'Albuterol Inhaler', description: '90mcg - 2 puffs as needed for asthma' },
  { name: 'Amoxicillin Suspensory', description: '250mg/5mL twice daily' },
  { name: 'Lisinopril Tablets', description: '10mg once daily in the morning' },
  { name: 'Ibuprofen (Advil)', description: '400mg every 6 hours' },
  { name: 'Metformin', description: '500mg twice daily with meals' },
  { name: 'Atorvastatin', description: '20mg once daily' },
  { name: 'Omeprazole', description: '20mg once daily' },
  { name: 'Levothyroxine', description: '50mcg once daily before food' },
  { name: 'Gabapentin', description: '300mg once daily at bedtime' },
  { name: 'Amlodipine', description: '5mg once daily' }
];
