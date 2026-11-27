# Multi-Tenant SaaS Isolation & Future Portability

> **In One Minute:** All dental clinics share **one central PostgreSQL database** for low cost and simple maintenance — while **PostgreSQL Row Level Security (`RLS`)** enforces an unbreakable digital wall around every `clinic_id` so Clinic A can never see a single byte of Clinic B's patients.

---

## 1. Visual Multi-Tenant & Performance Architecture

![High-Performance Sync Shield and Multi-Tenant SaaS Isolation](../../assets/diagrams/05-multitenant-performance-flow.svg)

---

## 2. Single Database (`clinic_id`) vs. Database-Per-Clinic

| Design Choice | Single PostgreSQL + `clinic_id` + RLS *(Chosen)* | Separate Database Per Clinic |
|---|---|---|
| **Cost at 1–100 Clinics** | ✅ One Supabase project (\$0 pilot → \$25/mo Pro) | ❌ Expensive & complex (\$25 × 100 = \$2,500/mo) |
| **Schema Migrations** | ✅ Deploy once for every clinic instantly | ❌ Must run & monitor 100 separate migrations |
| **Data Security** | ✅ Enforced inside PostgreSQL kernel via RLS | ✅ Physically separated |
| **Future Portability** | ✅ Any massive clinic can be exported by `WHERE clinic_id = X` later! | ✅ Already separate |

> [!IMPORTANT]
> **Core Portability Principle:**
> Always include `clinic_id UUID NOT NULL` on every business table (`doctors`, `patients`, `appointments`, `consultations`, `service_types`) and always prefix composite indexes with `clinic_id`. If a huge multi-branch dental hospital ever needs its own dedicated PostgreSQL instance, you can export `WHERE clinic_id = '...'` and route its traffic there **without rewriting the application**.

---

## 3. Role-Based Access Control (Strict Medical Privacy)

Because this system handles sensitive patient health data, permissions are enforced **at the database layer** (never only by hiding buttons in React):

| Role | What They Can Read / Write | What Is Strictly Blocked |
|---|---|---|
| **Patient** | Own profile, own appointments, own queue ETA, public doctor slot availability. | Other patients' names, other patients' slots, internal doctor notes. |
| **Receptionist** | Own clinic's patient directory (contact/booking fields), all clinic schedules, live queue check-in. | Sensitive clinical diagnosis/notes (unless explicitly authorized), other clinics. |
| **Dentist** | Own calendar, assigned patients' medical alerts, Last 3 consultations, treatment notes. | Other clinics' data, SaaS billing tables. |
| **Clinic Admin** | Own clinic's doctors, work schedules, service durations, operational analytics. | Other clinics' data, SaaS super-admin controls. |
| **SaaS Super Admin** | Clinic subscriptions, billing status, aggregated usage telemetry (`DB MB`, `Egress`, `Active Users`). | **No unauthorized access to private patient medical records.** |

---

## 4. High-Performance PostgreSQL RLS Pattern

A classic Supabase pitfall is writing naive RLS policies that re-evaluate `auth.jwt()` on every single scanned row. Always wrap JWT lookups in a scalar `(SELECT ...)` subquery so PostgreSQL computes the user's `clinic_id` **once per query** (InitPlan optimization) and uses the `clinic_id` index:

```sql
-- Fast, index-friendly multi-tenant RLS policy
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "clinic_staff_isolation_appointments"
ON appointments
FOR ALL
TO authenticated
USING (
  clinic_id = (SELECT (auth.jwt() ->> 'clinic_id')::uuid)
)
WITH CHECK (
  clinic_id = (SELECT (auth.jwt() ->> 'clinic_id')::uuid)
);

-- Supporting composite index so PostgreSQL never does a full table scan
CREATE INDEX idx_appointments_clinic_doctor_time
  ON appointments (clinic_id, doctor_id, start_time);
```

> [!WARNING]
> **WATCH OUT — Realtime Channels Must Also Be Scoped:**
> Database RLS alone does not save you if your frontend subscribes everyone to a single global Realtime room. Always namespace Realtime Broadcast channels strictly by tenant:
> - Staff queue channel: `clinic:{clinic_id}:queue`
> - Doctor room channel: `clinic:{clinic_id}:doctor:{doctor_id}`
> - Patient status channel: `clinic:{clinic_id}:patient:{patient_id}`

---

> [!TIP]
> **Continue to [`Chapter 03 — Appointment Scheduling Engine`](../03-appointment-scheduling-engine/README.md)** to see how automated work-hour slots and atomic zero-conflict locking work.
