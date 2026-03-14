import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Patient } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function PatientList({ patients }: { patients: Patient[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-5 py-4 font-medium">Patient</th>
            <th className="px-5 py-4 font-medium">Primary Provider</th>
            <th className="px-5 py-4 font-medium">Insurance</th>
            <th className="px-5 py-4 font-medium">Last Visit</th>
            <th className="px-5 py-4 font-medium">Risk</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td className="px-5 py-4">
                <Link href={`/patients/${patient.id}`} className="font-semibold text-slate-950 hover:text-brand-700">
                  {patient.fullName}
                </Link>
                <p className="mt-1 text-slate-500">
                  {patient.gender} • DOB {formatDate(patient.dob)}
                </p>
              </td>
              <td className="px-5 py-4 text-slate-600">{patient.primaryProvider}</td>
              <td className="px-5 py-4 text-slate-600">{patient.insurance}</td>
              <td className="px-5 py-4 text-slate-600">{formatDate(patient.lastVisit)}</td>
              <td className="px-5 py-4">
                <Badge tone={patient.riskFlag === "High" ? "red" : patient.riskFlag === "Medium" ? "amber" : "green"}>
                  {patient.riskFlag}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
