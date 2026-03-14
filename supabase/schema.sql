create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'provider', 'staff', 'patient');
  end if;

  if not exists (select 1 from pg_type where typname = 'appointment_status') then
    create type public.appointment_status as enum ('booked', 'checked_in', 'completed', 'cancelled');
  end if;

  if not exists (select 1 from pg_type where typname = 'claim_status') then
    create type public.claim_status as enum ('draft', 'submitted', 'in_review', 'paid', 'denied');
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_status') then
    create type public.payment_status as enum ('paid', 'pending', 'overdue');
  end if;
end $$;

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.app_role not null default 'staff',
  provider_id uuid,
  patient_id uuid,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.providers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.users (id) on delete set null,
  display_name text not null,
  specialty text,
  npi text,
  availability jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  dob date not null,
  gender text not null,
  phone text not null,
  email text,
  insurance text,
  allergies text[] not null default '{}',
  address text,
  emergency_contact text,
  primary_provider_id uuid references public.providers (id) on delete set null,
  primary_provider_name text,
  risk_flag text not null default 'Low',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  provider_id uuid not null references public.providers (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  location text not null,
  visit_type text not null,
  status public.appointment_status not null default 'booked',
  notes text,
  created_by uuid references public.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.medical_records (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  authored_by uuid references public.users (id) on delete set null,
  encounter_date date not null,
  chief_complaint text not null,
  subjective text not null,
  objective text not null,
  assessment text not null,
  plan text not null,
  vitals jsonb not null default '{}'::jsonb,
  history text[] not null default '{}',
  ai_summary text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.prescriptions (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  medication text not null,
  sig text not null,
  prescribed_by text not null,
  started_at date not null,
  interaction_warning text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.lab_results (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  panel text not null,
  collected_at date not null,
  status text not null default 'pending',
  file_name text not null,
  storage_path text,
  uploaded_by uuid references public.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  amount numeric(10, 2) not null,
  status public.payment_status not null default 'pending',
  issued_at date not null,
  paid_at date,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.claims (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  payment_id uuid references public.payments (id) on delete cascade,
  payer_name text,
  status public.claim_status not null default 'draft',
  submitted_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  sender_id uuid references public.users (id) on delete set null,
  subject text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.patient_registrations (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  intake_status text not null default 'invited',
  insurance_status text not null default 'pending',
  consent_signed_at timestamptz,
  forms_completed text[] not null default '{}',
  preferred_pharmacy text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.insurance_verifications (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  payer_name text not null,
  member_id text not null,
  status text not null default 'pending',
  verified_at timestamptz,
  benefits_summary text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.document_assets (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  category text not null,
  file_name text not null,
  ocr_status text not null default 'pending',
  uploaded_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  specialty text not null,
  referred_to text not null,
  reason text not null,
  status text not null default 'draft',
  follow_up_date date,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  appointment_id uuid references public.appointments (id) on delete set null,
  channel text not null,
  scheduled_for timestamptz not null,
  status text not null default 'queued',
  message text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  quantity_on_hand integer not null default 0,
  reorder_threshold integer not null default 0,
  location text not null,
  unit text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.quality_metrics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  program text not null,
  performance numeric(5, 2) not null,
  target numeric(5, 2) not null,
  period_label text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.chart_reviews (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  record_id uuid references public.medical_records (id) on delete cascade,
  reviewer text not null,
  status text not null default 'queued',
  findings text[] not null default '{}',
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.communication_hub (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  channel text not null,
  subject text not null,
  body text not null,
  sent_at timestamptz not null,
  audience text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.telehealth_sessions (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  provider_id uuid not null references public.providers (id) on delete cascade,
  starts_at timestamptz not null,
  status text not null default 'scheduled',
  room_url text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.prior_authorizations (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients (id) on delete cascade,
  medication_or_service text not null,
  payer_name text not null,
  status text not null default 'draft',
  notes text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.interoperability_events (
  id uuid primary key default gen_random_uuid(),
  resource_type text not null,
  source text not null,
  status text not null default 'queued',
  timestamp timestamptz not null default timezone('utc', now())
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users (id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'users_provider_id_fkey') then
    alter table public.users
      add constraint users_provider_id_fkey
      foreign key (provider_id)
      references public.providers (id)
      on delete set null;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'users_patient_id_fkey') then
    alter table public.users
      add constraint users_patient_id_fkey
      foreign key (patient_id)
      references public.patients (id)
      on delete set null;
  end if;
end $$;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  derived_name text;
  requested_role text;
  assigned_role public.app_role;
begin
  derived_name := coalesce(
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'name', ''),
    split_part(coalesce(new.email, 'New User'), '@', 1)
  );

  requested_role := lower(coalesce(new.raw_user_meta_data ->> 'role', 'staff'));
  assigned_role := case
    when requested_role in ('admin', 'provider', 'staff', 'patient') then requested_role::public.app_role
    else 'staff'::public.app_role
  end;

  insert into public.users (id, full_name, email, role)
  values (new.id, derived_name, new.email, assigned_role)
  on conflict (id) do update
    set full_name = excluded.full_name,
        email = excluded.email;

  return new;
end;
$$;

create or replace function public.current_role()
returns public.app_role
language sql
stable
as $$
  select role from public.users where id = auth.uid()
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
as $$
  select public.current_role() in ('admin', 'provider', 'staff')
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select public.current_role() = 'admin'
$$;

create or replace function public.can_access_patient(target_patient_id uuid)
returns boolean
language sql
stable
as $$
  select
    public.is_staff()
    or exists (
      select 1
      from public.users
      where id = auth.uid()
        and role = 'patient'
        and patient_id = target_patient_id
    )
$$;

drop trigger if exists handle_users_updated_at on public.users;
create trigger handle_users_updated_at
before update on public.users
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_providers_updated_at on public.providers;
create trigger handle_providers_updated_at
before update on public.providers
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_patients_updated_at on public.patients;
create trigger handle_patients_updated_at
before update on public.patients
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_appointments_updated_at on public.appointments;
create trigger handle_appointments_updated_at
before update on public.appointments
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_medical_records_updated_at on public.medical_records;
create trigger handle_medical_records_updated_at
before update on public.medical_records
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_patient_registrations_updated_at on public.patient_registrations;
create trigger handle_patient_registrations_updated_at
before update on public.patient_registrations
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_inventory_items_updated_at on public.inventory_items;
create trigger handle_inventory_items_updated_at
before update on public.inventory_items
for each row execute procedure public.handle_updated_at();

drop trigger if exists handle_claims_updated_at on public.claims;
create trigger handle_claims_updated_at
before update on public.claims
for each row execute procedure public.handle_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

alter table public.users enable row level security;
alter table public.providers enable row level security;
alter table public.patients enable row level security;
alter table public.appointments enable row level security;
alter table public.medical_records enable row level security;
alter table public.prescriptions enable row level security;
alter table public.lab_results enable row level security;
alter table public.payments enable row level security;
alter table public.claims enable row level security;
alter table public.messages enable row level security;
alter table public.patient_registrations enable row level security;
alter table public.insurance_verifications enable row level security;
alter table public.document_assets enable row level security;
alter table public.referrals enable row level security;
alter table public.reminders enable row level security;
alter table public.inventory_items enable row level security;
alter table public.quality_metrics enable row level security;
alter table public.chart_reviews enable row level security;
alter table public.communication_hub enable row level security;
alter table public.telehealth_sessions enable row level security;
alter table public.prior_authorizations enable row level security;
alter table public.interoperability_events enable row level security;
alter table public.audit_logs enable row level security;

drop policy if exists "users can view own profile" on public.users;
create policy "users can view own profile"
on public.users
for select
using (id = auth.uid() or public.is_staff());

drop policy if exists "admins manage users" on public.users;
create policy "admins manage users"
on public.users
for all
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "staff view providers" on public.providers;
create policy "staff view providers"
on public.providers
for select
using (public.is_staff());

drop policy if exists "admins manage providers" on public.providers;
create policy "admins manage providers"
on public.providers
for all
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "patient chart access" on public.patients;
create policy "patient chart access"
on public.patients
for select
using (public.can_access_patient(id));

drop policy if exists "staff manage patients" on public.patients;
create policy "staff manage patients"
on public.patients
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "appointment access" on public.appointments;
create policy "appointment access"
on public.appointments
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage appointments" on public.appointments;
create policy "staff manage appointments"
on public.appointments
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "clinical records access" on public.medical_records;
create policy "clinical records access"
on public.medical_records
for select
using (public.can_access_patient(patient_id));

drop policy if exists "providers manage medical records" on public.medical_records;
create policy "providers manage medical records"
on public.medical_records
for all
using (public.current_role() in ('admin', 'provider'))
with check (public.current_role() in ('admin', 'provider'));

drop policy if exists "prescription access" on public.prescriptions;
create policy "prescription access"
on public.prescriptions
for select
using (public.can_access_patient(patient_id));

drop policy if exists "providers manage prescriptions" on public.prescriptions;
create policy "providers manage prescriptions"
on public.prescriptions
for all
using (public.current_role() in ('admin', 'provider'))
with check (public.current_role() in ('admin', 'provider'));

drop policy if exists "lab result access" on public.lab_results;
create policy "lab result access"
on public.lab_results
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage lab results" on public.lab_results;
create policy "staff manage lab results"
on public.lab_results
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "payments access" on public.payments;
create policy "payments access"
on public.payments
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage payments" on public.payments;
create policy "staff manage payments"
on public.payments
for all
using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

drop policy if exists "claims access" on public.claims;
create policy "claims access"
on public.claims
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage claims" on public.claims;
create policy "staff manage claims"
on public.claims
for all
using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

drop policy if exists "message access" on public.messages;
create policy "message access"
on public.messages
for select
using (public.can_access_patient(patient_id));

drop policy if exists "participants create messages" on public.messages;
create policy "participants create messages"
on public.messages
for insert
with check (
  public.is_staff()
  or exists (
    select 1 from public.users
    where id = auth.uid()
      and role = 'patient'
      and patient_id = messages.patient_id
  )
);

drop policy if exists "patient registration access" on public.patient_registrations;
create policy "patient registration access"
on public.patient_registrations
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage registrations" on public.patient_registrations;
create policy "staff manage registrations"
on public.patient_registrations
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "insurance verification access" on public.insurance_verifications;
create policy "insurance verification access"
on public.insurance_verifications
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage insurance verifications" on public.insurance_verifications;
create policy "staff manage insurance verifications"
on public.insurance_verifications
for all
using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

drop policy if exists "document asset access" on public.document_assets;
create policy "document asset access"
on public.document_assets
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage document assets" on public.document_assets;
create policy "staff manage document assets"
on public.document_assets
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "referral access" on public.referrals;
create policy "referral access"
on public.referrals
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage referrals" on public.referrals;
create policy "staff manage referrals"
on public.referrals
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "reminder access" on public.reminders;
create policy "reminder access"
on public.reminders
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage reminders" on public.reminders;
create policy "staff manage reminders"
on public.reminders
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "staff access inventory" on public.inventory_items;
create policy "staff access inventory"
on public.inventory_items
for select
using (public.is_staff());

drop policy if exists "staff manage inventory" on public.inventory_items;
create policy "staff manage inventory"
on public.inventory_items
for all
using (public.current_role() in ('admin', 'staff'))
with check (public.current_role() in ('admin', 'staff'));

drop policy if exists "staff access quality metrics" on public.quality_metrics;
create policy "staff access quality metrics"
on public.quality_metrics
for select
using (public.is_staff());

drop policy if exists "staff manage quality metrics" on public.quality_metrics;
create policy "staff manage quality metrics"
on public.quality_metrics
for all
using (public.current_role() in ('admin', 'provider', 'staff'))
with check (public.current_role() in ('admin', 'provider', 'staff'));

drop policy if exists "chart review access" on public.chart_reviews;
create policy "chart review access"
on public.chart_reviews
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage chart reviews" on public.chart_reviews;
create policy "staff manage chart reviews"
on public.chart_reviews
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "communication hub access" on public.communication_hub;
create policy "communication hub access"
on public.communication_hub
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage communication hub" on public.communication_hub;
create policy "staff manage communication hub"
on public.communication_hub
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "telehealth access" on public.telehealth_sessions;
create policy "telehealth access"
on public.telehealth_sessions
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage telehealth sessions" on public.telehealth_sessions;
create policy "staff manage telehealth sessions"
on public.telehealth_sessions
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "prior authorization access" on public.prior_authorizations;
create policy "prior authorization access"
on public.prior_authorizations
for select
using (public.can_access_patient(patient_id));

drop policy if exists "staff manage prior authorizations" on public.prior_authorizations;
create policy "staff manage prior authorizations"
on public.prior_authorizations
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "staff access interoperability events" on public.interoperability_events;
create policy "staff access interoperability events"
on public.interoperability_events
for select
using (public.is_staff());

drop policy if exists "staff manage interoperability events" on public.interoperability_events;
create policy "staff manage interoperability events"
on public.interoperability_events
for all
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "admins read audit logs" on public.audit_logs;
create policy "admins read audit logs"
on public.audit_logs
for select
using (public.is_admin());

drop policy if exists "service writes audit logs" on public.audit_logs;
create policy "service writes audit logs"
on public.audit_logs
for insert
with check (public.is_staff());

insert into storage.buckets (id, name, public)
values ('lab-reports', 'lab-reports', false)
on conflict (id) do nothing;
