import { Activity, BellRing, FileText, Workflow } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { getDashboardData } from "@/lib/queries";
import { formatTime } from "@/lib/utils";

export default async function DashboardPage() {
  await requireRole(["admin", "provider", "staff"]);
  const data = await getDashboardData();

  return (
    <AppShell activePath="/dashboard">
      <PageHeader
        eyebrow="Operations overview"
        title="Practice dashboard"
        description="Track today’s schedule, patient throughput, revenue cycle signals, and staff coordination from a single control center."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="section-grid">
        <SectionCard title="Today’s appointments" description="Live clinic schedule with quick patient flow context.">
          <div className="space-y-3">
            {data.todaysAppointments.map((appointment) => (
              <article
                key={appointment.id}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:flex md:items-center md:justify-between"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-950">{appointment.patientName}</p>
                  <p className="text-sm text-slate-600">
                    {appointment.visitType} with {appointment.providerName}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-3 md:mt-0">
                  <Badge tone="blue">{appointment.location}</Badge>
                  <p className="text-sm font-medium text-slate-700">{formatTime(appointment.startsAt)}</p>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="Patient flow" description="Operational load by stage for front-desk and MA teams.">
            <div className="grid gap-3">
              {[
                { label: "Waiting", value: data.patientFlow.waiting, icon: BellRing },
                { label: "In exam room", value: data.patientFlow.inRoom, icon: Workflow },
                { label: "At checkout", value: data.patientFlow.checkout, icon: Activity }
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white">
                      <Icon className="h-4 w-4 text-slate-700" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{label}</span>
                  </div>
                  <span className="text-2xl font-semibold text-slate-950">{value}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Revenue cycle pulse" description="Simple claim tracking for the MVP billing workflow.">
            <div className="grid gap-3">
              {[
                { label: "Submitted", value: data.claimSummary.submitted },
                { label: "Paid", value: data.claimSummary.paid },
                { label: "Denied", value: data.claimSummary.denied }
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-950">{item.value}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Integration status" description="Mock adapters ready for future external connections.">
            <div className="space-y-3">
              {[
                "FHIR connector placeholder",
                "SMS reminders placeholder",
                "Insurance verification placeholder"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4">
                  <FileText className="h-4 w-4 text-brand-700" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </section>
    </AppShell>
  );
}
