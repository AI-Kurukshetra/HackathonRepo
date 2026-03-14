import { z } from "zod";

export const patientSchema = z.object({
  fullName: z.string().min(2),
  dob: z.string().min(4),
  gender: z.string().min(1),
  phone: z.string().min(7),
  email: z.string().email(),
  insurance: z.string().min(2),
  allergies: z.array(z.string()).default([]),
  address: z.string().min(5),
  emergencyContact: z.string().min(5),
  primaryProvider: z.string().min(2),
  riskFlag: z.enum(["Low", "Medium", "High"]).default("Low")
});

export const appointmentSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  providerId: z.string().uuid().or(z.string().min(3)),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  location: z.string().min(2),
  visitType: z.string().min(2),
  status: z.enum(["booked", "checked_in", "completed", "cancelled"]).default("booked")
});

export const medicalRecordSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  encounterDate: z.string().min(4),
  chiefComplaint: z.string().min(2),
  subjective: z.string().min(5),
  objective: z.string().min(5),
  assessment: z.string().min(5),
  plan: z.string().min(5),
  vitals: z.object({
    bp: z.string(),
    pulse: z.string(),
    temp: z.string(),
    weight: z.string(),
    spo2: z.string()
  }),
  history: z.array(z.string()).default([])
});

export const prescriptionSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  medication: z.string().min(2),
  sig: z.string().min(5),
  prescribedBy: z.string().min(2),
  startedAt: z.string().min(4),
  interactionWarning: z.string().optional()
});

export const invoiceSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  patientName: z.string().min(2),
  amount: z.number().positive(),
  status: z.enum(["paid", "pending", "overdue"]).default("pending"),
  issuedAt: z.string().min(4),
  claimStatus: z.enum(["draft", "submitted", "in_review", "paid", "denied"]).default("draft")
});

export const messageSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  subject: z.string().min(2),
  body: z.string().min(5)
});

export const labResultSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  panel: z.string().min(2),
  collectedAt: z.string().min(4),
  status: z.enum(["pending", "reviewed"]).default("pending"),
  fileName: z.string().min(3),
  storagePath: z.string().optional()
});

export const clinicalAssistantRequestSchema = z.object({
  input: z.string().min(20)
});

export const patientRegistrationSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  intakeStatus: z.enum(["invited", "submitted", "reviewed"]).default("invited"),
  insuranceStatus: z.enum(["pending", "verified", "failed", "manual_review"]).default("pending"),
  consentSignedAt: z.string().datetime().nullable().optional(),
  formsCompleted: z.array(z.string()).default([]),
  preferredPharmacy: z.string().min(2)
});

export const insuranceVerificationSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  payerName: z.string().min(2),
  memberId: z.string().min(2),
  status: z.enum(["pending", "verified", "failed", "manual_review"]).default("pending"),
  verifiedAt: z.string().datetime().nullable().optional(),
  benefitsSummary: z.string().min(5)
});

export const documentAssetSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  category: z.enum(["insurance", "consent", "lab", "clinical", "referral"]),
  fileName: z.string().min(3),
  ocrStatus: z.enum(["pending", "indexed"]).default("pending"),
  uploadedAt: z.string().datetime()
});

export const referralSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  specialty: z.string().min(2),
  referredTo: z.string().min(2),
  reason: z.string().min(5),
  status: z.enum(["draft", "sent", "scheduled", "completed"]).default("draft"),
  followUpDate: z.string().nullable().optional()
});

export const reminderSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  appointmentId: z.string().uuid().or(z.string().min(3)).nullable().optional(),
  channel: z.enum(["sms", "email", "phone"]),
  scheduledFor: z.string().datetime(),
  status: z.enum(["queued", "sent", "failed"]).default("queued"),
  message: z.string().min(5)
});

export const inventoryItemSchema = z.object({
  name: z.string().min(2),
  category: z.enum(["supply", "medication", "equipment"]),
  quantityOnHand: z.number().nonnegative(),
  reorderThreshold: z.number().nonnegative(),
  location: z.string().min(2),
  unit: z.string().min(1)
});

export const qualityMetricSchema = z.object({
  name: z.string().min(2),
  program: z.enum(["HEDIS", "MIPS", "Custom"]),
  performance: z.number().min(0).max(100),
  target: z.number().min(0).max(100),
  periodLabel: z.string().min(2)
});

export const chartReviewSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  recordId: z.string().uuid().or(z.string().min(3)),
  reviewer: z.string().min(2),
  status: z.enum(["queued", "in_review", "completed"]).default("queued"),
  findings: z.array(z.string()).default([]),
  reviewedAt: z.string().datetime().nullable().optional()
});

export const communicationHubSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  channel: z.enum(["sms", "email", "phone", "portal"]),
  subject: z.string().min(2),
  body: z.string().min(5),
  sentAt: z.string().datetime(),
  audience: z.enum(["patient", "care_team"])
});

export const telehealthSessionSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  providerId: z.string().uuid().or(z.string().min(3)),
  startsAt: z.string().datetime(),
  status: z.enum(["scheduled", "live", "completed", "cancelled"]).default("scheduled"),
  roomUrl: z.string().url()
});

export const priorAuthorizationSchema = z.object({
  patientId: z.string().uuid().or(z.string().min(3)),
  medicationOrService: z.string().min(2),
  payerName: z.string().min(2),
  status: z.enum(["draft", "submitted", "approved", "denied"]).default("draft"),
  notes: z.string().min(5)
});
