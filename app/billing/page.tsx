import { AppShell } from "@/components/app-shell";
import { InvoiceTable } from "@/components/billing/invoice-table";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth";
import { getInvoices } from "@/lib/queries";

export default async function BillingPage() {
  await requireRole(["admin", "staff"]);
  const invoices = await getInvoices();

  return (
    <AppShell activePath="/billing">
      <PageHeader
        eyebrow="Revenue cycle"
        title="Billing & claims"
        description="Generate invoices, track payments, and monitor basic claim status for ambulatory encounters."
        actions={
          <>
            <Button variant="secondary">Export aging</Button>
            <Button>Create invoice</Button>
          </>
        }
      />

      <section className="section-grid">
        <SectionCard title="Invoice tracker" description="Simple MVP billing board for collections and payer follow-up.">
          <InvoiceTable invoices={invoices} />
        </SectionCard>

        <SectionCard title="Claims workflow" description="Current MVP supports draft, submission, review, paid, and denied states.">
          <div className="space-y-3">
            {[
              ["Eligibility check", "Placeholder integration for real-time insurance verification"],
              ["Claim scrubber", "Placeholder rules engine for coding and claim edits"],
              ["Payment posting", "Staff workflow for ERA/EOB reconciliation in later iterations"]
            ].map(([title, description]) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{title}</p>
                <p className="mt-1 text-sm text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
