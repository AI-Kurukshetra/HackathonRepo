export type UserRole = "admin" | "provider" | "staff" | "patient";
export type AppointmentStatus = "booked" | "checked_in" | "completed" | "cancelled";
export type ClaimStatus = "draft" | "submitted" | "in_review" | "paid" | "denied";
export type PaymentStatus = "paid" | "pending" | "overdue";
export type VerificationStatus = "pending" | "verified" | "failed" | "manual_review";
export type ReferralStatus = "draft" | "sent" | "scheduled" | "completed";
export type ReminderChannel = "sms" | "email" | "phone";
export type InventoryCategory = "supply" | "medication" | "equipment";
export type ReviewStatus = "queued" | "in_review" | "completed";
export type TelehealthStatus = "scheduled" | "live" | "completed" | "cancelled";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  providerId?: string | null;
  patientId?: string | null;
}

export interface Patient {
  id: string;
  fullName: string;
  dob: string;
  gender: "Female" | "Male" | "Non-binary" | "Other";
  phone: string;
  email: string;
  insurance: string;
  allergies: string[];
  address: string;
  emergencyContact: string;
  primaryProvider: string;
  lastVisit: string;
  riskFlag: "Low" | "Medium" | "High";
}

export interface TimelineEvent {
  id: string;
  title: string;
  type: "appointment" | "lab" | "note" | "billing" | "message";
  timestamp: string;
  description: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  startsAt: string;
  endsAt: string;
  location: string;
  visitType: string;
  status: AppointmentStatus;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  encounterDate: string;
  chiefComplaint: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  vitals: {
    bp: string;
    pulse: string;
    temp: string;
    weight: string;
    spo2: string;
  };
  history: string[];
}

export interface Prescription {
  id: string;
  patientId: string;
  medication: string;
  sig: string;
  prescribedBy: string;
  startedAt: string;
  interactionWarning?: string;
}

export interface LabResult {
  id: string;
  patientId: string;
  panel: string;
  collectedAt: string;
  status: "pending" | "reviewed";
  fileName: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  amount: number;
  status: PaymentStatus;
  issuedAt: string;
  claimStatus: ClaimStatus;
}

export interface MessageThread {
  id: string;
  patientId: string;
  patientName: string;
  preview: string;
  updatedAt: string;
  unread: boolean;
}

export interface DashboardMetric {
  label: string;
  value: string;
  change: string;
}

export interface DashboardData {
  metrics: DashboardMetric[];
  todaysAppointments: Appointment[];
  patientFlow: {
    waiting: number;
    inRoom: number;
    checkout: number;
  };
  claimSummary: {
    submitted: number;
    paid: number;
    denied: number;
  };
}

export interface ClinicalAssistantResponse {
  soapNote: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  visitSummary: string;
  suggestedDiagnoses: string[];
}

export interface PatientRegistration {
  id: string;
  patientId: string;
  intakeStatus: "invited" | "submitted" | "reviewed";
  insuranceStatus: VerificationStatus;
  consentSignedAt?: string | null;
  formsCompleted: string[];
  preferredPharmacy: string;
}

export interface InsuranceVerification {
  id: string;
  patientId: string;
  payerName: string;
  memberId: string;
  status: VerificationStatus;
  verifiedAt?: string | null;
  benefitsSummary: string;
}

export interface DocumentAsset {
  id: string;
  patientId: string;
  category: "insurance" | "consent" | "lab" | "clinical" | "referral";
  fileName: string;
  ocrStatus: "pending" | "indexed";
  uploadedAt: string;
}

export interface Referral {
  id: string;
  patientId: string;
  specialty: string;
  referredTo: string;
  reason: string;
  status: ReferralStatus;
  followUpDate?: string | null;
}

export interface Reminder {
  id: string;
  patientId: string;
  appointmentId?: string | null;
  channel: ReminderChannel;
  scheduledFor: string;
  status: "queued" | "sent" | "failed";
  message: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: InventoryCategory;
  quantityOnHand: number;
  reorderThreshold: number;
  location: string;
  unit: string;
}

export interface QualityMetricItem {
  id: string;
  name: string;
  program: "HEDIS" | "MIPS" | "Custom";
  performance: number;
  target: number;
  periodLabel: string;
}

export interface ChartReview {
  id: string;
  patientId: string;
  recordId: string;
  reviewer: string;
  status: ReviewStatus;
  findings: string[];
  reviewedAt?: string | null;
}

export interface CommunicationHubItem {
  id: string;
  patientId: string;
  channel: ReminderChannel | "portal";
  subject: string;
  body: string;
  sentAt: string;
  audience: "patient" | "care_team";
}

export interface TelehealthSession {
  id: string;
  patientId: string;
  providerId: string;
  startsAt: string;
  status: TelehealthStatus;
  roomUrl: string;
}

export interface RiskPrediction {
  patientId: string;
  riskLevel: "Low" | "Medium" | "High";
  drivers: string[];
  recommendedActions: string[];
}

export interface SchedulingRecommendation {
  providerId: string;
  recommendedSlot: string;
  rationale: string;
}

export interface InteroperabilityEvent {
  id: string;
  resourceType: "patient" | "observation" | "appointment" | "document";
  source: string;
  status: "queued" | "sent" | "acknowledged" | "failed";
  timestamp: string;
}

export interface PriorAuthorization {
  id: string;
  patientId: string;
  medicationOrService: string;
  payerName: string;
  status: "draft" | "submitted" | "approved" | "denied";
  notes: string;
}
