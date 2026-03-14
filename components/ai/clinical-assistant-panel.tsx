"use client";

import { useState } from "react";
import { BrainCircuit, LoaderCircle } from "lucide-react";

import { SectionCard } from "@/components/section-card";
import { Button } from "@/components/ui/button";
import type { ClinicalAssistantResponse } from "@/lib/types";

const defaultTranscript = `Patient reports worsening evening blood pressure readings despite taking lisinopril most days. No chest pain, no shortness of breath, mild headaches twice this week. BP in clinic 152 over 94, pulse 82, weight stable. Plan to increase lisinopril to 20 milligrams daily, repeat CMP and ask patient to submit a seven day home blood pressure log.`;

export function ClinicalAssistantPanel() {
  const [notes, setNotes] = useState(defaultTranscript);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClinicalAssistantResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/ai/clinical-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          input: notes
        })
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Unable to generate AI draft.");
      }

      const payload = (await response.json()) as ClinicalAssistantResponse;
      setResult(payload);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard
      title="AI Clinical Assistant"
      description="Convert free-text or transcribed dictation into structured SOAP notes, visit summaries, and diagnosis suggestions."
    >
      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Dictation or note transcript
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className="mt-2 min-h-48 w-full rounded-3xl border border-slate-200 px-4 py-4 outline-none transition focus:border-brand-500"
            />
          </label>
          <Button className="gap-2" onClick={handleGenerate} type="button" disabled={loading}>
            {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <BrainCircuit className="h-4 w-4" />}
            Generate draft
          </Button>
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        </div>

        <div className="space-y-4">
          {result ? (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  ["Subjective", result.soapNote.subjective],
                  ["Objective", result.soapNote.objective],
                  ["Assessment", result.soapNote.assessment],
                  ["Plan", result.soapNote.plan]
                ].map(([title, content]) => (
                  <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{content}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Visit Summary</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{result.visitSummary}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Suggested Diagnoses</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {result.suggestedDiagnoses.map((diagnosis) => (
                    <li key={diagnosis} className="rounded-2xl bg-slate-50 px-3 py-2">
                      {diagnosis}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="flex h-full min-h-80 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
              AI-generated SOAP content will appear here. In production, pair this with clinician review, audit logging,
              and PHI-safe retention policies.
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  );
}
