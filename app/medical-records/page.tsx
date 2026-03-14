import { AppShell } from "@/components/app-shell";
import { ClinicalAssistantPanel } from "@/components/ai/clinical-assistant-panel";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { SoapNoteCard } from "@/components/records/soap-note-card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { getLabResults, getMedicalRecords, getPrescriptions } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export default async function MedicalRecordsPage() {
  await requireRole(["admin", "provider", "staff"]);
  const [records, prescriptions, labs] = await Promise.all([
    getMedicalRecords(),
    getPrescriptions(),
    getLabResults()
  ]);

  return (
    <AppShell activePath="/medical-records">
      <PageHeader
        eyebrow="Clinical workspace"
        title="Medical records"
        description="Review SOAP documentation, vitals, history, prescriptions, and lab results from a unified charting workspace."
        actions={<Button>New encounter note</Button>}
      />

      <ClinicalAssistantPanel />

      <section className="section-grid">
        <SectionCard title="SOAP notes" description="Recent ambulatory encounters and vitals tracking.">
          <div className="space-y-4">
            {records.map((record) => (
              <SoapNoteCard key={record.id} record={record} />
            ))}
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="Active medications" description="Prescription list plus interaction warning placeholder.">
            <div className="space-y-3">
              {prescriptions.map((prescription) => (
                <article key={prescription.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">{prescription.medication}</p>
                  <p className="mt-1 text-sm text-slate-600">{prescription.sig}</p>
                  {prescription.interactionWarning ? (
                    <p className="mt-3 rounded-2xl bg-amber-100 px-3 py-2 text-sm text-amber-800">
                      {prescription.interactionWarning}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Lab uploads" description="Track uploads and attach reports to the patient chart.">
            <div className="space-y-3">
              {labs.map((lab) => (
                <article key={lab.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">{lab.panel}</p>
                  <p className="mt-1 text-sm text-slate-600">{lab.fileName}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">{formatDate(lab.collectedAt)}</p>
                </article>
              ))}
            </div>
          </SectionCard>
        </div>
      </section>
    </AppShell>
  );
}
