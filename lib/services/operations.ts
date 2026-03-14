import { appointments, patients, riskPredictions, schedulingRecommendations } from "@/lib/mock-data";

export async function generateRiskPrediction(patientId: string) {
  const existing = riskPredictions.find((prediction) => prediction.patientId === patientId);

  if (existing) {
    return existing;
  }

  const patient = patients.find((entry) => entry.id === patientId);

  if (!patient) {
    return null;
  }

  return {
    patientId,
    riskLevel: patient.riskFlag,
    drivers: [
      `Most recent visit on ${patient.lastVisit}`,
      `${patient.allergies.length} documented allergy entries`
    ],
    recommendedActions: [
      "Review patient timeline before next encounter",
      "Confirm preventive care and medication reconciliation"
    ]
  };
}

export async function recommendScheduling(providerId?: string) {
  if (providerId) {
    const existing = schedulingRecommendations.filter((item) => item.providerId === providerId);

    if (existing.length > 0) {
      return existing;
    }

    const providerAppointments = appointments.filter((appointment) => appointment.providerId === providerId);
    const nextAppointment = providerAppointments[0];

    if (!nextAppointment) {
      return [];
    }

    return [
      {
        providerId,
        recommendedSlot: nextAppointment.startsAt,
        rationale: "Uses the next available provider block in the current template."
      }
    ];
  }

  return schedulingRecommendations;
}
