import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { PatientForm } from "@/components/patients/patient-form";
import { PatientList } from "@/components/patients/patient-list";
import { SectionCard } from "@/components/section-card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { getPatients } from "@/lib/queries";

export default async function PatientsPage() {
  await requireRole(["admin", "provider", "staff"]);
  const patients = await getPatients();

  return (
    <AppShell activePath="/patients">
      <PageHeader
        eyebrow="Patient registry"
        title="Patient management"
        description="Manage demographics, payer details, allergies, and chart access for the ambulatory care population."
        actions={<Button>Add new patient</Button>}
      />

      <section className="section-grid">
        <SectionCard title="Patient directory" description="Role-aware access and timeline drill-down for each chart.">
          <PatientList patients={patients} />
        </SectionCard>

        <SectionCard title="Quick intake" description="MVP form for creating or updating a patient profile.">
          <PatientForm />
        </SectionCard>
      </section>
    </AppShell>
  );
}
