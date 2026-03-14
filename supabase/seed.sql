-- Sample MVP seed data
-- Run this after schema.sql. It is safe to re-run.

insert into public.providers (id, display_name, specialty, npi, availability)
values
  (
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1001',
    'Dr. Maya Patel',
    'Internal Medicine',
    '1457391021',
    '[{"day":"Mon","start":"08:30","end":"15:30"},{"day":"Wed","start":"08:30","end":"15:30"}]'::jsonb
  ),
  (
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1002',
    'Dr. Hannah Cole',
    'Family Medicine',
    '1758391022',
    '[{"day":"Tue","start":"09:00","end":"16:00"},{"day":"Thu","start":"09:00","end":"16:00"}]'::jsonb
  ),
  (
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1003',
    'PA Jordan Brooks',
    'Primary Care',
    '1658391023',
    '[{"day":"Fri","start":"09:00","end":"13:00"}]'::jsonb
  )
on conflict (id) do nothing;

insert into public.patients (
  id,
  full_name,
  dob,
  gender,
  phone,
  email,
  insurance,
  allergies,
  address,
  emergency_contact,
  primary_provider_id,
  primary_provider_name,
  risk_flag
)
values
  (
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    'Angela Ruiz',
    '1988-04-22',
    'Female',
    '(555) 410-2234',
    'angela.ruiz@example.com',
    'Blue Horizon PPO',
    array['Penicillin', 'Peanuts'],
    '1264 Oakline Ave, Austin, TX',
    'Marco Ruiz, (555) 410-9931',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1001',
    'Dr. Maya Patel',
    'Medium'
  ),
  (
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    'Isaac Monroe',
    '1976-11-02',
    'Male',
    '(555) 410-2388',
    'isaac.monroe@example.com',
    'Aetna Gold',
    array['Latex'],
    '409 Elm Crest Dr, Austin, TX',
    'Rita Monroe, (555) 410-0102',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1002',
    'Dr. Hannah Cole',
    'High'
  ),
  (
    '17f4d9ac-7e14-41f0-8f48-4d0b62411003',
    'Sofia Chen',
    '1996-09-16',
    'Female',
    '(555) 410-7776',
    'sofia.chen@example.com',
    'United Care HMO',
    array['Sulfa drugs'],
    '99 Brook Street, Austin, TX',
    'Elaine Chen, (555) 410-5204',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1001',
    'Dr. Maya Patel',
    'Low'
  )
on conflict (id) do nothing;

insert into public.appointments (
  id,
  patient_id,
  provider_id,
  starts_at,
  ends_at,
  location,
  visit_type,
  status
)
values
  (
    '2b8df429-e4b3-42ad-9d8d-fac412b11001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1001',
    '2026-03-14T09:00:00Z',
    '2026-03-14T09:30:00Z',
    'Room 4',
    'Follow-up',
    'booked'
  ),
  (
    '2b8df429-e4b3-42ad-9d8d-fac412b11002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1002',
    '2026-03-14T10:00:00Z',
    '2026-03-14T10:45:00Z',
    'Telehealth',
    'Hypertension review',
    'checked_in'
  ),
  (
    '2b8df429-e4b3-42ad-9d8d-fac412b11003',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411003',
    '0b2a0f9b-70d3-4c4b-8d21-1f4d237f1001',
    '2026-03-14T14:30:00Z',
    '2026-03-14T15:00:00Z',
    'Room 2',
    'Annual wellness',
    'booked'
  )
on conflict (id) do nothing;

insert into public.medical_records (
  id,
  patient_id,
  encounter_date,
  chief_complaint,
  subjective,
  objective,
  assessment,
  plan,
  vitals,
  history
)
values
  (
    '39da1680-968c-4a50-84c3-29d1d9e51001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    '2026-03-10',
    'Persistent migraines',
    'Reports increased migraine frequency over the past 2 weeks with photophobia and nausea.',
    'Neuro exam nonfocal. Mild tenderness over trapezius. No vision changes observed in clinic.',
    'Migraine without aura, worsened by sleep disruption and stress.',
    'Adjust abortive therapy, counsel on trigger tracking, follow-up in 2 weeks.',
    '{"bp":"128/82","pulse":"76","temp":"98.4 F","weight":"142 lb","spo2":"99%"}'::jsonb,
    array['Migraine', 'Seasonal allergies']
  ),
  (
    '39da1680-968c-4a50-84c3-29d1d9e51002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    '2026-03-14',
    'Blood pressure follow-up',
    'Home readings remain elevated in the evenings despite improved medication adherence.',
    'BP elevated in clinic. No edema. Cardiac exam normal rate and rhythm.',
    'Stage 2 hypertension with partial response to therapy.',
    'Increase lisinopril, repeat labs in 10 days, enroll patient in BP monitoring outreach.',
    '{"bp":"152/94","pulse":"82","temp":"98.6 F","weight":"198 lb","spo2":"98%"}'::jsonb,
    array['Hypertension', 'Hyperlipidemia']
  )
on conflict (id) do nothing;

insert into public.prescriptions (
  id,
  patient_id,
  medication,
  sig,
  prescribed_by,
  started_at,
  interaction_warning
)
values
  (
    '478763f0-31d4-4a12-bb08-c8be8c601001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    'Sumatriptan 50 mg',
    'Take 1 tablet at onset of migraine. May repeat after 2 hours.',
    'Dr. Maya Patel',
    '2026-03-10',
    'Placeholder: review SSRI interaction risk.'
  ),
  (
    '478763f0-31d4-4a12-bb08-c8be8c601002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    'Lisinopril 20 mg',
    'Take 1 tablet by mouth daily.',
    'Dr. Hannah Cole',
    '2026-03-14',
    null
  )
on conflict (id) do nothing;

insert into public.lab_results (
  id,
  patient_id,
  panel,
  collected_at,
  status,
  file_name
)
values
  (
    '5ebaf634-6db5-4da0-a15c-aef4c6d01001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    'CMP + Lipid Panel',
    '2026-03-04',
    'reviewed',
    'cmp-lipid-isaac-monroe.pdf'
  ),
  (
    '5ebaf634-6db5-4da0-a15c-aef4c6d01002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    'CBC',
    '2026-03-12',
    'pending',
    'cbc-angela-ruiz.pdf'
  )
on conflict (id) do nothing;

insert into public.payments (
  id,
  patient_id,
  amount,
  status,
  issued_at,
  paid_at
)
values
  (
    '6e55dbde-3903-4f28-b7d2-63c76b3f1001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    180.00,
    'paid',
    '2026-03-11',
    '2026-03-11'
  ),
  (
    '6e55dbde-3903-4f28-b7d2-63c76b3f1002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    240.00,
    'pending',
    '2026-03-14',
    null
  )
on conflict (id) do nothing;

insert into public.claims (
  id,
  patient_id,
  payment_id,
  payer_name,
  status,
  submitted_at
)
values
  (
    '78ffb7d8-bf95-4f85-8e34-4d7494f91001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    '6e55dbde-3903-4f28-b7d2-63c76b3f1001',
    'Blue Horizon PPO',
    'paid',
    '2026-03-11T15:00:00Z'
  ),
  (
    '78ffb7d8-bf95-4f85-8e34-4d7494f91002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411002',
    '6e55dbde-3903-4f28-b7d2-63c76b3f1002',
    'Aetna Gold',
    'submitted',
    '2026-03-14T16:00:00Z'
  )
on conflict (id) do nothing;

insert into public.messages (
  id,
  patient_id,
  subject,
  body
)
values
  (
    '82a3f28b-11ca-4f15-ae56-7b4a34351001',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411001',
    'Travel medication guidance',
    'Can I take my migraine medication before traveling tomorrow?'
  ),
  (
    '82a3f28b-11ca-4f15-ae56-7b4a34351002',
    '17f4d9ac-7e14-41f0-8f48-4d0b62411003',
    'Wellness screening form',
    'Uploaded my wellness screening form and insurance card.'
  )
on conflict (id) do nothing;
