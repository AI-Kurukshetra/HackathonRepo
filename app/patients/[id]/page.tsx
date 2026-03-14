import { notFound } from "next/navigation";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { getLabResults, getMedicalRecords, getPatientById, getPatientTimeline, getPrescriptions } from "@/lib/queries";
import { formatDate, formatTime } from "@/lib/utils";

export default async function PatientDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(["admin", "provider", "staff"]);
  const { id } = await params;
  const patient = await getPatientById(id);

  if (!patient) {
    notFound();
  }

  const [timeline, records, labs, medications] = await Promise.all([
    getPatientTimeline(id),
    getMedicalRecords(id),
    getLabResults(id),
    getPrescriptions(id)
  ]);

  return (
    <AppShell activePath="/patients">
      <PageHeader
        eyebrow="Patient chart"
        title={patient.fullName}
        description={`${patient.primaryProvider} • ${patient.insurance} • ${patient.phone}`}
      />

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard title="Demographics" description="Core registration and chart safety details.">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["DOB", formatDate(patient.dob)],
              ["Gender", patient.gender],
              ["Email", patient.email],
              ["Emergency contact", patient.emergencyContact],
              ["Address", patient.address],
              ["Allergies", patient.allergies.join(", ")]
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
                <p className="mt-2 text-sm text-slate-700">{value}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Timeline" description="Appointments, notes, lab uploads, billing, and communication history.">
          <div className="space-y-3">
            {timeline.map((event) => (
              <article key={event.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-950">{event.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{event.description}</p>
                  </div>
                  <div className="text-right">
                    <Badge tone="blue">{event.type}</Badge>
                    <p className="mt-2 text-xs text-slate-500">{formatTime(event.timestamp)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <SectionCard title="Latest records">
          <div className="space-y-3">
            {records.map((record) => (
              <div key={record.id} className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{record.chiefComplaint}</p>
                <p className="mt-1 text-sm text-slate-600">{record.assessment}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Prescriptions">
          <div className="space-y-3">
            {medications.map((prescription) => (
              <div key={prescription.id} className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{prescription.medication}</p>
                <p className="mt-1 text-sm text-slate-600">{prescription.sig}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Lab history">
          <div className="space-y-3">
            {labs.map((lab) => (
              <div key={lab.id} className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{lab.panel}</p>
                <p className="mt-1 text-sm text-slate-600">{formatDate(lab.collectedAt)}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
