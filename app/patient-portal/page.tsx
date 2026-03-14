import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { MessageThreadList } from "@/components/portal/message-thread";
import { SectionCard } from "@/components/section-card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { getAppointments, getMedicalRecords, getMessages } from "@/lib/queries";
import { formatDate, formatTime } from "@/lib/utils";

export default async function PatientPortalPage() {
  await requireRole(["admin", "provider", "staff", "patient"]);
  const [appointments, records, messages] = await Promise.all([
    getAppointments(),
    getMedicalRecords(),
    getMessages()
  ]);

  return (
    <AppShell activePath="/patient-portal">
      <PageHeader
        eyebrow="Patient-facing experience"
        title="Patient portal"
        description="A portal-ready surface for secure messaging, appointment visibility, and longitudinal record access."
        actions={<Button>Invite patient</Button>}
      />

      <section className="section-grid">
        <SectionCard title="Upcoming appointments">
          <div className="space-y-3">
            {appointments.map((appointment) => (
              <article key={appointment.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{appointment.patientName}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {formatDate(appointment.startsAt)} at {formatTime(appointment.startsAt)}
                </p>
                <p className="mt-2 text-sm text-slate-500">{appointment.visitType}</p>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Messages">
          <MessageThreadList threads={messages} />
        </SectionCard>
      </section>

      <SectionCard title="Shared visit summaries" description="Chart excerpts patients can review after a visit.">
        <div className="grid gap-3 md:grid-cols-2">
          {records.map((record) => (
            <article key={record.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-950">{record.chiefComplaint}</p>
              <p className="mt-2 text-sm text-slate-600">{record.plan}</p>
            </article>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
