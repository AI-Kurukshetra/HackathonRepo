import {
  appointments,
  chartReviews,
  communicationHubItems,
  dashboardData,
  documentAssets,
  invoices,
  insuranceVerifications,
  interoperabilityEvents,
  inventoryItems,
  labResults,
  medicalRecords,
  messageThreads,
  patientTimeline,
  patients,
  patientRegistrations,
  priorAuthorizations,
  prescriptions
  ,
  qualityMetrics,
  referrals,
  reminders,
  riskPredictions,
  schedulingRecommendations,
  telehealthSessions
} from "@/lib/mock-data";

export async function getDashboardData() {
  return dashboardData;
}

export async function getPatients() {
  return patients;
}

export async function getPatientById(patientId: string) {
  return patients.find((patient) => patient.id === patientId) ?? null;
}

export async function getPatientTimeline(patientId: string) {
  return patientTimeline[patientId] ?? [];
}

export async function getAppointments() {
  return appointments;
}

export async function getMedicalRecords(patientId?: string) {
  return patientId
    ? medicalRecords.filter((record) => record.patientId === patientId)
    : medicalRecords;
}

export async function getPrescriptions(patientId?: string) {
  return patientId
    ? prescriptions.filter((prescription) => prescription.patientId === patientId)
    : prescriptions;
}

export async function getLabResults(patientId?: string) {
  return patientId
    ? labResults.filter((result) => result.patientId === patientId)
    : labResults;
}

export async function getInvoices() {
  return invoices;
}

export async function getMessages(patientId?: string) {
  return patientId
    ? messageThreads.filter((thread) => thread.patientId === patientId)
    : messageThreads;
}

export async function getPatientRegistrations(patientId?: string) {
  return patientId
    ? patientRegistrations.filter((registration) => registration.patientId === patientId)
    : patientRegistrations;
}

export async function getInsuranceVerifications(patientId?: string) {
  return patientId
    ? insuranceVerifications.filter((verification) => verification.patientId === patientId)
    : insuranceVerifications;
}

export async function getDocumentAssets(patientId?: string) {
  return patientId
    ? documentAssets.filter((document) => document.patientId === patientId)
    : documentAssets;
}

export async function getReferrals(patientId?: string) {
  return patientId
    ? referrals.filter((referral) => referral.patientId === patientId)
    : referrals;
}

export async function getReminders(patientId?: string) {
  return patientId
    ? reminders.filter((reminder) => reminder.patientId === patientId)
    : reminders;
}

export async function getInventoryItems() {
  return inventoryItems;
}

export async function getQualityMetrics() {
  return qualityMetrics;
}

export async function getChartReviews(patientId?: string) {
  return patientId
    ? chartReviews.filter((review) => review.patientId === patientId)
    : chartReviews;
}

export async function getCommunicationHubItems(patientId?: string) {
  return patientId
    ? communicationHubItems.filter((item) => item.patientId === patientId)
    : communicationHubItems;
}

export async function getTelehealthSessions(patientId?: string) {
  return patientId
    ? telehealthSessions.filter((session) => session.patientId === patientId)
    : telehealthSessions;
}

export async function getRiskPrediction(patientId: string) {
  return riskPredictions.find((prediction) => prediction.patientId === patientId) ?? null;
}

export async function getSchedulingRecommendations(providerId?: string) {
  return providerId
    ? schedulingRecommendations.filter((recommendation) => recommendation.providerId === providerId)
    : schedulingRecommendations;
}

export async function getInteroperabilityEvents() {
  return interoperabilityEvents;
}

export async function getPriorAuthorizations(patientId?: string) {
  return patientId
    ? priorAuthorizations.filter((authorization) => authorization.patientId === patientId)
    : priorAuthorizations;
}
