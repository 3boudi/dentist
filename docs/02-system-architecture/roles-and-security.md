# Role-Based Access Control & Medical Privacy (PostgreSQL RLS)

> **In One Minute:** Because this system serves **one dedicated dental clinic**, the database stays clean and direct — **PostgreSQL Row Level Security (`RLS`)** focuses 100% on protecting patient privacy across your **4 clinic roles**, enforced directly inside the database kernel.

---

## 1. Visual Performance Shield & Role Privacy

![High-Performance Sync Shield and Single-Clinic Role Privacy](../../assets/diagrams/05-performance-and-security-shield.svg)

---

## 2. The 4 Clinic Roles & Exact Permissions

Because this platform stores sensitive patient health details (allergies, diagnoses, treatments), access rules are enforced **in PostgreSQL** (never just by hiding UI buttons):

| Role | What They Can Read / Write | What Is Strictly Blocked |
|---|---|---|
| **1. Patient (`patient`)** | Own profile, own appointments, own live queue ETA, public open slot times. | Other patients' names, phone numbers, bookings, or editing clinical notes. |
| **2. Receptionist (`receptionist`)** | Patient contact directory (name/phone), all clinic bookings, live queue check-in & status. | Editing medical diagnoses, treatment notes, or doctor clinical prescriptions. |
| **3. Dentist (`dentist`)** | Own schedule & queue, patient medical alerts, Last 3 consultations, writing clinical notes & treatments. | Deleting clinic settings or system backup configs (unless also Clinic Manager). |
| **4. Clinic Manager (`clinic_manager`)** | Doctor work hours & breaks, treatment service durations, clinic analytics, DB/Egress/Backup monitor. | *(Often assigned to the head dentist alongside the `dentist` role.)* |

---

## 3. Clean Single-Clinic PostgreSQL RLS Policies

Always wrap `auth.uid()` and `auth.jwt()` inside `(SELECT ...)` so PostgreSQL evaluates the user's identity **once per query** (InitPlan optimization) instead of per row:

```sql
-- 1. Patients: see own row; clinic staff see directory
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "patients_self_or_staff_read"
ON patients
FOR SELECT
TO authenticated
USING (
  auth_user_id = (SELECT auth.uid())
  OR (SELECT auth.jwt() ->> 'role') IN ('receptionist', 'dentist', 'clinic_manager')
);

-- 2. Consultations (Private Clinical Records): ONLY Dentist can write; patient/dentist read policy
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "consultations_dentist_full_access"
ON consultations
FOR ALL
TO authenticated
USING (
  (SELECT auth.jwt() ->> 'role') = 'dentist'
)
WITH CHECK (
  (SELECT auth.jwt() ->> 'role') = 'dentist'
);
```

> [!WARNING]
> **WATCH OUT — Keep Realtime Channels Scoped Too:**
> Even inside a single clinic, never broadcast a patient's personal queue status to a public room where other patients listen! Use 3 clean channels:
> - `clinic:queue` → Receptionist & Waiting Room TV only
> - `doctor:{doctor_id}:room` → Dentist Chair Screen only
> - `patient:{patient_id}:status` → Only that specific patient's phone/browser

---

> [!TIP]
> **Continue to [`Chapter 03 — Appointment Scheduling Engine`](../03-appointment-scheduling-engine/README.md)** to see how automated work-hour slots and atomic zero-conflict locking work.
