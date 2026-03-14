import OpenAI from "openai";
import { NextResponse } from "next/server";

import { logAuditEvent } from "@/lib/audit";
import { CLINICAL_ASSISTANT_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { env, hasOpenAiEnv } from "@/lib/config";
import { authorizeRoles } from "@/lib/supabase/auth";
import { clinicalAssistantRequestSchema } from "@/lib/validation";

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    soapNote: {
      type: "object",
      additionalProperties: false,
      properties: {
        subjective: { type: "string" },
        objective: { type: "string" },
        assessment: { type: "string" },
        plan: { type: "string" }
      },
      required: ["subjective", "objective", "assessment", "plan"]
    },
    visitSummary: { type: "string" },
    suggestedDiagnoses: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: ["soapNote", "visitSummary", "suggestedDiagnoses"]
} as const;

export async function POST(request: Request) {
  const profile = await authorizeRoles(["admin", "provider", "staff"]);

  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = clinicalAssistantRequestSchema.parse(await request.json());

  if (!hasOpenAiEnv) {
    return NextResponse.json({
      soapNote: {
        subjective: "Patient reports elevated evening blood pressure despite partial medication adherence and mild headaches.",
        objective: "Clinic blood pressure 152/94 with pulse 82. No chest pain or dyspnea documented.",
        assessment: "Hypertension remains above goal with possible adherence and dosing gaps.",
        plan: "Increase lisinopril to 20 mg daily, repeat CMP, and review 7-day home BP log."
      },
      visitSummary:
        "Follow-up visit focused on uncontrolled blood pressure. Medication plan was intensified and home monitoring reinforced.",
      suggestedDiagnoses: ["Uncontrolled hypertension", "Medication adherence challenge", "Tension-type headache"]
    });
  }

  const client = new OpenAI({
    apiKey: env.openAiApiKey
  });

  const response = await client.responses.create({
    model: env.openAiModel,
    store: false,
    input: [
      {
        role: "system",
        content: CLINICAL_ASSISTANT_SYSTEM_PROMPT
      },
      {
        role: "user",
        content: `Transform this ambulatory care note into a structured SOAP draft, a visit summary, and suggested diagnoses:\n\n${payload.input}`
      }
    ],
    text: {
      format: {
        type: "json_schema",
        name: "clinical_assistant_output",
        schema,
        strict: true
      }
    }
  });

  const content = response.output_text;

  if (!content) {
    return NextResponse.json({ error: "No AI output returned or the request was refused." }, { status: 502 });
  }

  const parsed = JSON.parse(content) as {
    soapNote: {
      subjective: string;
      objective: string;
      assessment: string;
      plan: string;
    };
    visitSummary: string;
    suggestedDiagnoses: string[];
  };

  await logAuditEvent({
    action: "ai.clinical_assistant.generated",
    resourceType: "ai_output",
    resourceId: crypto.randomUUID(),
    actorId: profile.id,
    metadata: {
      model: env.openAiModel
    }
  });

  return NextResponse.json(parsed);
}
