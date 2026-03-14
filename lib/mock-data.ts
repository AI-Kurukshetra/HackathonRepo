import type {
  Appointment,
  ChartReview,
  CommunicationHubItem,
  DashboardData,
  DocumentAsset,
  Invoice,
  InsuranceVerification,
  InteroperabilityEvent,
  InventoryItem,
  LabResult,
  MedicalRecord,
  MessageThread,
  Patient,
  PatientRegistration,
  PriorAuthorization,
  Prescription,
  QualityMetricItem,
  Referral,
  Reminder,
  RiskPrediction,
  SchedulingRecommendation,
  TelehealthSession,
  TimelineEvent,
  UserProfile
} from "@/lib/types";

export const demoUser: UserProfile = {
  id: "user-demo-provider",
  fullName: "Dr. Maya Patel",
  email: "maya.patel@nextgenclinic.com",
  role: "provider",
  providerId: "prov-001"
};

export const patients: Patient[] = [
  {
    id: "pat-001",
    fullName: "Angela Ruiz",
    dob: "1988-04-22",
    gender: "Female",
    phone: "(555) 410-2234",
    email: "angela.ruiz@example.com",
    insurance: "Blue Horizon PPO",
    allergies: ["Penicillin", "Peanuts"],
    address: "1264 Oakline Ave, Austin, TX",
    emergencyContact: "Marco Ruiz, (555) 410-9931",
    primaryProvider: "Dr. Maya Patel",
    lastVisit: "2026-03-10",
    riskFlag: "Medium"
  },
  {
    id: "pat-002",
    fullName: "Isaac Monroe",
    dob: "1976-11-02",
    gender: "Male",
    phone: "(555) 410-2388",
    email: "isaac.monroe@example.com",
    insurance: "Aetna Gold",
    allergies: ["Latex"],
    address: "409 Elm Crest Dr, Austin, TX",
    emergencyContact: "Rita Monroe, (555) 410-0102",
    primaryProvider: "Dr. Hannah Cole",
    lastVisit: "2026-03-14",
    riskFlag: "High"
  },
  {
    id: "pat-003",
    fullName: "Sofia Chen",
    dob: "1996-09-16",
    gender: "Female",
    phone: "(555) 410-7776",
    email: "sofia.chen@example.com",
    insurance: "United Care HMO",
    allergies: ["Sulfa drugs"],
    address: "99 Brook Street, Austin, TX",
    emergencyContact: "Elaine Chen, (555) 410-5204",
    primaryProvider: "Dr. Maya Patel",
    lastVisit: "2026-03-13",
    riskFlag: "Low"
  }
];

export const appointments: Appointment[] = [
  {
    id: "appt-001",
    patientId: "pat-001",
    patientName: "Angela Ruiz",
    providerId: "prov-001",
    providerName: "Dr. Maya Patel",
    startsAt: "2026-03-14T09:00:00.000Z",
    endsAt: "2026-03-14T09:30:00.000Z",
    location: "Room 4",
    visitType: "Follow-up",
    status: "booked"
  },
  {
    id: "appt-002",
    patientId: "pat-002",
    patientName: "Isaac Monroe",
    providerId: "prov-002",
    providerName: "Dr. Hannah Cole",
    startsAt: "2026-03-14T10:00:00.000Z",
    endsAt: "2026-03-14T10:45:00.000Z",
    location: "Telehealth",
    visitType: "Hypertension review",
    status: "checked_in"
  },
  {
    id: "appt-003",
    patientId: "pat-003",
    patientName: "Sofia Chen",
    providerId: "prov-001",
    providerName: "Dr. Maya Patel",
    startsAt: "2026-03-14T14:30:00.000Z",
    endsAt: "2026-03-14T15:00:00.000Z",
    location: "Room 2",
    visitType: "Annual wellness",
    status: "booked"
  }
];

export const medicalRecords: MedicalRecord[] = [
  {
    id: "rec-001",
    patientId: "pat-001",
    encounterDate: "2026-03-10",
    chiefComplaint: "Persistent migraines",
    subjective:
      "Reports increased migraine frequency over the past 2 weeks with photophobia and nausea.",
    objective:
      "Neuro exam nonfocal. Mild tenderness over trapezius. No vision changes observed in clinic.",
    assessment:
      "Migraine without aura, worsened by sleep disruption and stress.",
    plan:
      "Adjust abortive therapy, counsel on trigger tracking, follow-up in 2 weeks.",
    vitals: {
      bp: "128/82",
      pulse: "76",
      temp: "98.4 F",
      weight: "142 lb",
      spo2: "99%"
    },
    history: ["Migraine", "Seasonal allergies"]
  },
  {
    id: "rec-002",
    patientId: "pat-002",
    encounterDate: "2026-03-14",
    chiefComplaint: "Blood pressure follow-up",
    subjective:
      "Home readings remain elevated in the evenings despite improved medication adherence.",
    objective:
      "BP elevated in clinic. No edema. Cardiac exam normal rate and rhythm.",
    assessment: "Stage 2 hypertension with partial response to therapy.",
    plan:
      "Increase lisinopril, repeat labs in 10 days, enroll patient in BP monitoring outreach.",
    vitals: {
      bp: "152/94",
      pulse: "82",
      temp: "98.6 F",
      weight: "198 lb",
      spo2: "98%"
    },
    history: ["Hypertension", "Hyperlipidemia"]
  }
];

export const prescriptions: Prescription[] = [
  {
    id: "rx-001",
    patientId: "pat-001",
    medication: "Sumatriptan 50 mg",
    sig: "Take 1 tablet at onset of migraine. May repeat after 2 hours.",
    prescribedBy: "Dr. Maya Patel",
    startedAt: "2026-03-10",
    interactionWarning: "Placeholder: review SSRI interaction risk."
  },
  {
    id: "rx-002",
    patientId: "pat-002",
    medication: "Lisinopril 20 mg",
    sig: "Take 1 tablet by mouth daily.",
    prescribedBy: "Dr. Hannah Cole",
    startedAt: "2026-03-14"
  }
];

export const labResults: LabResult[] = [
  {
    id: "lab-001",
    patientId: "pat-002",
    panel: "CMP + Lipid Panel",
    collectedAt: "2026-03-04",
    status: "reviewed",
    fileName: "cmp-lipid-isaac-monroe.pdf"
  },
  {
    id: "lab-002",
    patientId: "pat-001",
    panel: "CBC",
    collectedAt: "2026-03-12",
    status: "pending",
    fileName: "cbc-angela-ruiz.pdf"
  }
];

export const invoices: Invoice[] = [
  {
    id: "inv-001",
    patientId: "pat-001",
    patientName: "Angela Ruiz",
    amount: 180,
    status: "paid",
    issuedAt: "2026-03-11",
    claimStatus: "paid"
  },
  {
    id: "inv-002",
    patientId: "pat-002",
    patientName: "Isaac Monroe",
    amount: 240,
    status: "pending",
    issuedAt: "2026-03-14",
    claimStatus: "submitted"
  }
];

export const messageThreads: MessageThread[] = [
  {
    id: "msg-001",
    patientId: "pat-001",
    patientName: "Angela Ruiz",
    preview: "Can I take my migraine medication before traveling tomorrow?",
    updatedAt: "2026-03-13T18:22:00.000Z",
    unread: true
  },
  {
    id: "msg-002",
    patientId: "pat-003",
    patientName: "Sofia Chen",
    preview: "Uploaded my wellness screening form and insurance card.",
    updatedAt: "2026-03-13T15:10:00.000Z",
    unread: false
  }
];

export const patientTimeline: Record<string, TimelineEvent[]> = {
  "pat-001": [
    {
      id: "tl-001",
      title: "Follow-up booked",
      type: "appointment",
      timestamp: "2026-03-14T09:00:00.000Z",
      description: "30-minute follow-up for migraine management."
    },
    {
      id: "tl-002",
      title: "CBC uploaded",
      type: "lab",
      timestamp: "2026-03-12T16:00:00.000Z",
      description: "Routine CBC pending provider review."
    },
    {
      id: "tl-003",
      title: "SOAP note completed",
      type: "note",
      timestamp: "2026-03-10T10:30:00.000Z",
      description: "Documented migraine treatment plan and medication adjustment."
    }
  ],
  "pat-002": [
    {
      id: "tl-004",
      title: "Claim submitted",
      type: "billing",
      timestamp: "2026-03-14T11:15:00.000Z",
      description: "Claim routed to payer for hypertension follow-up visit."
    },
    {
      id: "tl-005",
      title: "BP outreach message sent",
      type: "message",
      timestamp: "2026-03-14T11:00:00.000Z",
      description: "Staff requested 7-day home blood pressure log."
    }
  ]
};

export const dashboardData: DashboardData = {
  metrics: [
    { label: "Visits Today", value: "28", change: "+12% vs yesterday" },
    { label: "Open Claims", value: "14", change: "3 need attention" },
    { label: "Portal Messages", value: "9", change: "2 unread > 24h" },
    { label: "Collections", value: "$12.4K", change: "+8% this week" }
  ],
  todaysAppointments: appointments,
  patientFlow: {
    waiting: 6,
    inRoom: 9,
    checkout: 3
  },
  claimSummary: {
    submitted: 14,
    paid: 39,
    denied: 2
  }
};

export const patientRegistrations: PatientRegistration[] = [
  {
    id: "reg-001",
    patientId: "pat-001",
    intakeStatus: "reviewed",
    insuranceStatus: "verified",
    consentSignedAt: "2026-03-08T14:10:00.000Z",
    formsCompleted: ["Demographics", "Consent", "Medical history"],
    preferredPharmacy: "Oakline Community Pharmacy"
  },
  {
    id: "reg-002",
    patientId: "pat-003",
    intakeStatus: "submitted",
    insuranceStatus: "pending",
    consentSignedAt: "2026-03-13T09:00:00.000Z",
    formsCompleted: ["Demographics", "Consent"],
    preferredPharmacy: "Brook Street Pharmacy"
  }
];

export const insuranceVerifications: InsuranceVerification[] = [
  {
    id: "ins-001",
    patientId: "pat-001",
    payerName: "Blue Horizon PPO",
    memberId: "BH-009132",
    status: "verified",
    verifiedAt: "2026-03-08T14:20:00.000Z",
    benefitsSummary: "Specialist and imaging benefits active. Copay $35."
  },
  {
    id: "ins-002",
    patientId: "pat-003",
    payerName: "United Care HMO",
    memberId: "UC-774120",
    status: "manual_review",
    verifiedAt: null,
    benefitsSummary: "Eligibility response delayed. Staff review needed before visit."
  }
];

export const documentAssets: DocumentAsset[] = [
  {
    id: "doc-001",
    patientId: "pat-001",
    category: "insurance",
    fileName: "angela-insurance-card.pdf",
    ocrStatus: "indexed",
    uploadedAt: "2026-03-08T14:05:00.000Z"
  },
  {
    id: "doc-002",
    patientId: "pat-002",
    category: "clinical",
    fileName: "bp-monitoring-log.pdf",
    ocrStatus: "pending",
    uploadedAt: "2026-03-14T11:45:00.000Z"
  }
];

export const referrals: Referral[] = [
  {
    id: "ref-001",
    patientId: "pat-001",
    specialty: "Neurology",
    referredTo: "Austin Headache Center",
    reason: "Escalating migraine frequency",
    status: "sent",
    followUpDate: "2026-03-20"
  },
  {
    id: "ref-002",
    patientId: "pat-002",
    specialty: "Cardiology",
    referredTo: "Capital Heart Group",
    reason: "Hypertension not fully controlled",
    status: "scheduled",
    followUpDate: "2026-03-22"
  }
];

export const reminders: Reminder[] = [
  {
    id: "rem-001",
    patientId: "pat-001",
    appointmentId: "appt-001",
    channel: "sms",
    scheduledFor: "2026-03-13T17:00:00.000Z",
    status: "sent",
    message: "Reminder: your follow-up visit is tomorrow at 9:00 AM."
  },
  {
    id: "rem-002",
    patientId: "pat-003",
    appointmentId: "appt-003",
    channel: "email",
    scheduledFor: "2026-03-13T18:00:00.000Z",
    status: "queued",
    message: "Please complete your intake forms before your annual wellness visit."
  }
];

export const inventoryItems: InventoryItem[] = [
  {
    id: "invtry-001",
    name: "Influenza vaccine",
    category: "medication",
    quantityOnHand: 46,
    reorderThreshold: 20,
    location: "Vaccine fridge",
    unit: "doses"
  },
  {
    id: "invtry-002",
    name: "Exam table paper",
    category: "supply",
    quantityOnHand: 8,
    reorderThreshold: 10,
    location: "Supply closet A",
    unit: "rolls"
  }
];

export const qualityMetrics: QualityMetricItem[] = [
  {
    id: "qm-001",
    name: "Hypertension BP control",
    program: "MIPS",
    performance: 74,
    target: 80,
    periodLabel: "Q1 2026"
  },
  {
    id: "qm-002",
    name: "Colorectal screening completion",
    program: "HEDIS",
    performance: 68,
    target: 75,
    periodLabel: "Q1 2026"
  }
];

export const chartReviews: ChartReview[] = [
  {
    id: "review-001",
    patientId: "pat-001",
    recordId: "rec-001",
    reviewer: "Maria Gomez, RN",
    status: "completed",
    findings: ["Medication list reconciled", "Migraine trigger diary recommended"],
    reviewedAt: "2026-03-11T09:20:00.000Z"
  },
  {
    id: "review-002",
    patientId: "pat-002",
    recordId: "rec-002",
    reviewer: "Renee Harper",
    status: "queued",
    findings: ["Awaiting lab review before closure"],
    reviewedAt: null
  }
];

export const communicationHubItems: CommunicationHubItem[] = [
  {
    id: "comm-001",
    patientId: "pat-001",
    channel: "portal",
    subject: "Travel medication guidance",
    body: "Provider sent instructions for migraine medication timing before travel.",
    sentAt: "2026-03-13T18:45:00.000Z",
    audience: "patient"
  },
  {
    id: "comm-002",
    patientId: "pat-002",
    channel: "phone",
    subject: "Blood pressure outreach",
    body: "Staff requested 7-day blood pressure log and repeat CMP scheduling.",
    sentAt: "2026-03-14T11:10:00.000Z",
    audience: "patient"
  }
];

export const telehealthSessions: TelehealthSession[] = [
  {
    id: "tele-001",
    patientId: "pat-002",
    providerId: "prov-002",
    startsAt: "2026-03-14T10:00:00.000Z",
    status: "completed",
    roomUrl: "https://telehealth.nextgenclinic.com/room/tele-001"
  }
];

export const riskPredictions: RiskPrediction[] = [
  {
    patientId: "pat-001",
    riskLevel: "Medium",
    drivers: ["Increasing migraine frequency", "Sleep disruption"],
    recommendedActions: ["Neurology referral follow-up", "Trigger tracking review"]
  },
  {
    patientId: "pat-002",
    riskLevel: "High",
    drivers: ["Persistent elevated blood pressure", "Chronic condition burden"],
    recommendedActions: ["Home BP monitoring outreach", "Cardiology referral coordination"]
  }
];

export const schedulingRecommendations: SchedulingRecommendation[] = [
  {
    providerId: "prov-001",
    recommendedSlot: "2026-03-16T08:45:00.000Z",
    rationale: "Low no-show window and existing follow-up block for chronic care."
  },
  {
    providerId: "prov-002",
    recommendedSlot: "2026-03-16T11:15:00.000Z",
    rationale: "Pairs hypertension reviews together and reduces room turnover gaps."
  }
];

export const interoperabilityEvents: InteroperabilityEvent[] = [
  {
    id: "interop-001",
    resourceType: "document",
    source: "Quest Diagnostics",
    status: "acknowledged",
    timestamp: "2026-03-12T16:05:00.000Z"
  },
  {
    id: "interop-002",
    resourceType: "appointment",
    source: "Regional HIE",
    status: "sent",
    timestamp: "2026-03-14T08:00:00.000Z"
  }
];

export const priorAuthorizations: PriorAuthorization[] = [
  {
    id: "pa-001",
    patientId: "pat-001",
    medicationOrService: "MRI brain without contrast",
    payerName: "Blue Horizon PPO",
    status: "submitted",
    notes: "Submitted with migraine frequency escalation and failed medication adjustment."
  }
];
