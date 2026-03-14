# NextGen Ambulatory Care Platform

Production-oriented MVP for a modern ambulatory EHR and practice management system built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, and OpenAI.

## MVP Scope

- Supabase authentication with role-aware access for `admin`, `provider`, `staff`, and `patient`
- Patient management with demographics, insurance, allergies, and chart timeline
- Appointment scheduling with provider slot visibility
- Medical records with SOAP notes, vitals, history, lab uploads, and prescriptions
- Billing and simple claims tracking
- Patient portal for appointments, records, and messaging
- Practice dashboard with operational metrics
- AI clinical assistant for SOAP structuring, visit summaries, and diagnosis suggestions

## Tech Stack

- Frontend: Next.js App Router + TypeScript + Tailwind CSS
- Backend: Next.js Route Handlers
- Data/Auth/Storage: Supabase PostgreSQL, Auth, and Storage
- AI: OpenAI via server-side Responses API integration
- Deployment: Vercel

## Folder Structure

```text
.
|-- app
|   |-- api
|   |   |-- ai/clinical-assistant/route.ts
|   |   |-- appointments/route.ts
|   |   |-- appointments/[id]/route.ts
|   |   |-- billing/invoices/route.ts
|   |   |-- lab-results/route.ts
|   |   |-- medical-records/route.ts
|   |   |-- messages/route.ts
|   |   |-- patients/route.ts
|   |   |-- patients/[id]/route.ts
|   |   |-- prescriptions/route.ts
|   |-- appointments/page.tsx
|   |-- billing/page.tsx
|   |-- dashboard/page.tsx
|   |-- login/page.tsx
|   |-- medical-records/page.tsx
|   |-- patient-portal/page.tsx
|   |-- patients/page.tsx
|   |-- patients/[id]/page.tsx
|   |-- settings/page.tsx
|   |-- globals.css
|   |-- layout.tsx
|   |-- not-found.tsx
|   `-- page.tsx
|-- components
|   |-- ai/clinical-assistant-panel.tsx
|   |-- appointments/appointment-calendar.tsx
|   |-- billing/invoice-table.tsx
|   |-- patients/patient-form.tsx
|   |-- patients/patient-list.tsx
|   |-- portal/message-thread.tsx
|   |-- records/soap-note-card.tsx
|   |-- ui/badge.tsx
|   |-- ui/button.tsx
|   |-- app-shell.tsx
|   |-- page-header.tsx
|   |-- section-card.tsx
|   `-- stat-card.tsx
|-- lib
|   |-- ai/prompts.ts
|   |-- supabase/auth.ts
|   |-- supabase/browser.ts
|   |-- supabase/middleware.ts
|   |-- supabase/server.ts
|   |-- audit.ts
|   |-- auth.ts
|   |-- config.ts
|   |-- mock-data.ts
|   |-- queries.ts
|   |-- types.ts
|   |-- utils.ts
|   `-- validation.ts
|-- supabase
|   |-- config.toml
|   |-- schema.sql
|   `-- seed.sql
|-- .env.example
|-- middleware.ts
|-- next.config.ts
|-- package.json
|-- tailwind.config.ts
`-- tsconfig.json
```

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5
APP_URL=http://localhost:3000
```

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npm run dev
   ```

3. Apply the Supabase schema:

   ```bash
   supabase db push
   ```

4. Create Auth users in Supabase, then mirror them in `public.users`.

## Supabase Configuration

- SQL schema lives in `supabase/schema.sql`
- Supabase local dev config lives in `supabase/config.toml`
- Route handlers use Supabase SSR helpers from `lib/supabase/*`
- Middleware refreshes sessions server-side
- RLS is enabled across PHI-bearing tables
- Storage bucket `lab-reports` is provisioned in the schema for lab uploads

## Core Pages

- `/login`
- `/dashboard`
- `/patients`
- `/patients/[id]`
- `/appointments`
- `/medical-records`
- `/billing`
- `/patient-portal`
- `/settings`

## API Surface

- `POST /api/patients`
- `PATCH|DELETE /api/patients/:id`
- `POST /api/appointments`
- `PATCH|DELETE /api/appointments/:id`
- `POST /api/medical-records`
- `POST /api/prescriptions`
- `POST /api/lab-results`
- `POST /api/billing/invoices`
- `POST /api/messages`
- `POST /api/ai/clinical-assistant`
- `POST /api/patient-registrations`
- `POST /api/insurance-verifications`
- `POST /api/document-assets`
- `POST /api/referrals`
- `POST /api/reminders`
- `POST /api/inventory`
- `POST /api/quality-metrics`
- `POST /api/chart-reviews`
- `POST /api/communication-hub`
- `POST /api/telehealth-sessions`
- `POST /api/prior-authorizations`
- `POST /api/interoperability/events`
- `POST /api/clinical-intelligence/risk`
- `POST /api/scheduling/recommendations`

## Added Non-UI Feature Support

The codebase now includes backend/domain support for additional product features from the requirements brief, even where full UI screens have not been built yet.

- Patient registration and digital intake
- Insurance verification workflows
- Document management with OCR status tracking
- Referral management
- Automated reminders
- Inventory management
- Quality metrics tracking
- Chart review workflows
- Communication hub records
- Telehealth session management
- Prior authorization tracking
- Interoperability event logging
- AI-assisted patient risk prediction
- Scheduling recommendation scaffolding

## Security Notes

- Keep all OpenAI calls on the server
- Use Supabase RLS to scope every read and write
- Audit every record mutation and AI generation event
- Disable model-side storage for PHI-sensitive AI requests
- Review access logging, BAA needs, retention, and encryption requirements before production launch

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the project into Vercel.
3. Add the environment variables from `.env.example`.
4. Connect your Supabase project values.
5. Run the schema in Supabase SQL Editor or via CLI.
6. Deploy and verify auth redirects, API routes, and storage policies.

## Notes

- The UI currently includes a demo-data fallback so the app can render before Supabase is connected.
- CRUD route handlers are wired for live Supabase-backed operation once environment variables are present.
- Placeholders are included for FHIR, SMS reminders, and insurance verification.
