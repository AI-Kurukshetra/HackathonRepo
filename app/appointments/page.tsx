import { AppShell } from "@/components/app-shell";
import { AppointmentCalendar } from "@/components/appointments/appointment-calendar";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { getAppointments } from "@/lib/queries";

export default async function AppointmentsPage() {
  await requireRole(["admin", "provider", "staff"]);
  const appointments = await getAppointments();

  return (
    <AppShell activePath="/appointments">
      <PageHeader
        eyebrow="Care access"
        title="Appointment scheduling"
        description="Book, move, or cancel visits while preserving provider capacity and front-desk visibility."
        actions={
          <>
            <Button variant="secondary">Provider templates</Button>
            <Button>Book appointment</Button>
          </>
        }
      />

      <section className="section-grid">
        <SectionCard title="Calendar view" description="Daily schedule across providers and visit types.">
          <AppointmentCalendar appointments={appointments} />
        </SectionCard>

        <SectionCard title="Availability slots" description="Reusable provider templates for ambulatory clinics.">
          <div className="space-y-3">
            {[
              ["Dr. Maya Patel", "08:30-12:00", "Follow-up + annual wellness"],
              ["Dr. Hannah Cole", "10:00-15:00", "Chronic care and telehealth"],
              ["PA Jordan Brooks", "09:00-13:00", "Same-day acute visits"]
            ].map(([provider, window, mix]) => (
              <article key={provider} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{provider}</p>
                <p className="mt-1 text-sm text-slate-600">{window}</p>
                <p className="mt-2 text-sm text-slate-500">{mix}</p>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
