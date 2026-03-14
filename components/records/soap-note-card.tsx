import type { MedicalRecord } from "@/lib/types";

import { formatDate } from "@/lib/utils";

export function SoapNoteCard({ record }: { record: MedicalRecord }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{formatDate(record.encounterDate)}</p>
          <h4 className="text-lg font-semibold text-slate-950">{record.chiefComplaint}</h4>
        </div>
        <div className="rounded-2xl bg-white px-4 py-2 text-sm text-slate-600">
          BP {record.vitals.bp} • Pulse {record.vitals.pulse} • SpO2 {record.vitals.spo2}
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {[
          { label: "Subjective", value: record.subjective },
          { label: "Objective", value: record.objective },
          { label: "Assessment", value: record.assessment },
          { label: "Plan", value: record.plan }
        ].map((section) => (
          <div key={section.label} className="rounded-2xl bg-white p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{section.label}</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{section.value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
