import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { Badge } from "@/components/ui/badge";
import { requireRole } from "@/lib/auth";
import { env, hasOpenAiEnv, hasSupabaseEnv } from "@/lib/config";

export default async function SettingsPage() {
  await requireRole(["admin", "provider", "staff"]);
  return (
    <AppShell activePath="/settings">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Review environment posture, integration readiness, and compliance controls before production deployment."
      />

      <section className="grid gap-4 xl:grid-cols-3">
        <SectionCard title="Environment status">
          <div className="space-y-3">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Supabase</p>
              <div className="mt-2 flex items-center justify-between">
                <p className="font-semibold text-slate-950">{env.supabaseUrl ?? "Not configured"}</p>
                <Badge tone={hasSupabaseEnv ? "green" : "amber"}>{hasSupabaseEnv ? "Ready" : "Needs keys"}</Badge>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">OpenAI</p>
              <div className="mt-2 flex items-center justify-between">
                <p className="font-semibold text-slate-950">{env.openAiModel}</p>
                <Badge tone={hasOpenAiEnv ? "green" : "amber"}>{hasOpenAiEnv ? "Ready" : "Needs key"}</Badge>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Security controls">
          <div className="space-y-3 text-sm text-slate-700">
            <p className="rounded-3xl bg-slate-50 p-4">Role-based access control enforced server-side via Supabase auth metadata and policy-aware queries.</p>
            <p className="rounded-3xl bg-slate-50 p-4">Audit logging schema records access-sensitive mutations and AI-assisted documentation events.</p>
            <p className="rounded-3xl bg-slate-50 p-4">RLS policies should be deployed to every PHI-bearing table before go-live.</p>
          </div>
        </SectionCard>

        <SectionCard title="Roadmap toggles">
          <div className="space-y-3">
            {[
              "AI patient risk prediction",
              "Intelligent appointment scheduling",
              "Telehealth video integration",
              "Population health analytics"
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
