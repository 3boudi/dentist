# Complete PostgreSQL Schema, Atomic Counters & Keep-Last-3 Retention SQL

> **In One Minute:** The exact relational database design for **Clinic Smart Management System** — built with Supabase PostgreSQL best practices (`clinic_id` multi-tenancy, `TIMESTAMPTZ`, `btree_gist` non-overlap constraint, composite indexes, idempotent lifetime counters, and safe transactional Keep-Last-3 pruning).

---

## 1. Entity-Relationship Diagram (ER Model)

```mermaid
erDiagram
    clinics ||--o{ doctors : employs
    clinics ||--o{ service_types : offers
    clinics ||--o{ patients : serves
    clinics ||--o{ appointments : owns
    doctors ||--o{ doctor_schedules : defines
    doctors ||--o{ appointments : performs
    service_types ||--o{ appointments : sets_duration
    patients ||--o{ appointments : books
    appointments ||--o| consultations : produces
    patients ||--o{ medical_archive : optional_cold_backup

    clinics {
        uuid id PK
        text name
        text timezone
        text retention_mode
        timestamptz created_at
    }
    doctors {
        uuid id PK
        uuid clinic_id FK
        text full_name
        text specialty
        boolean is_active
    }
    doctor_schedules {
        uuid id PK
        uuid clinic_id FK
        uuid doctor_id FK
        smallint day_of_week
        time work_start
        time work_end
        time break_start
        time break_end
    }
    service_types {
        uuid id PK
        uuid clinic_id FK
        text name
        smallint duration_minutes
        boolean is_active
    }
    patients {
        uuid id PK
        uuid clinic_id FK
        uuid auth_user_id UK
        text full_name
        text phone
        text medical_alerts
        int total_bookings
        int attended_count
        int consulted_count
        int absent_count
        int cancelled_count
    }
    appointments {
        uuid id PK
        uuid clinic_id FK
        uuid doctor_id FK
        uuid patient_id FK
        uuid service_type_id FK
        timestamptz start_time
        timestamptz end_time
        text status
        boolean stats_finalized
        timestamptz arrived_at
        timestamptz started_at
        timestamptz completed_at
    }
    consultations {
        uuid id PK
        uuid clinic_id FK
        uuid patient_id FK
        uuid appointment_id UK
        uuid doctor_id FK
        text tooth_or_area
        text diagnosis
        text treatment
        text notes
        timestamptz created_at
    }
```

---

## 2. Production PostgreSQL DDL (Tables, Constraints & Indexes)

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 1. Appointment status enum
CREATE TYPE appointment_status AS ENUM (
  'booked',
  'arrived',
  'waiting',
  'in_consultation',
  'completed',
  'absent',
  'cancelled'
);

-- 2. Tenants (Dental Clinics)
CREATE TABLE clinics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  timezone TEXT NOT NULL DEFAULT 'Africa/Algiers',
  retention_mode TEXT NOT NULL DEFAULT 'archive_then_prune'
    CHECK (retention_mode IN ('hard_delete_old', 'archive_then_prune', 'keep_all')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Doctors (Each has an independent calendar)
CREATE TABLE doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  auth_user_id UUID UNIQUE,
  full_name TEXT NOT NULL,
  specialty TEXT NOT NULL DEFAULT 'General Dentistry',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Doctor Weekly Work Hours & Breaks
CREATE TABLE doctor_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  doctor_id UUID NOT NULL REFERENCES doctors(id),
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  work_start TIME NOT NULL,
  work_end TIME NOT NULL,
  break_start TIME,
  break_end TIME,
  CHECK (work_end > work_start),
  UNIQUE (doctor_id, day_of_week)
);

-- 5. Variable Dental Service Durations
CREATE TABLE service_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  name TEXT NOT NULL,
  duration_minutes SMALLINT NOT NULL CHECK (duration_minutes BETWEEN 5 AND 240),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 6. Persistent Patient Profiles + Lifetime Reliability Counters
CREATE TABLE patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  auth_user_id UUID UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  medical_alerts TEXT,              -- Allergies, chronic conditions, anesthesia warnings
  total_bookings INTEGER NOT NULL DEFAULT 0 CHECK (total_bookings >= 0),
  attended_count INTEGER NOT NULL DEFAULT 0 CHECK (attended_count >= 0),
  consulted_count INTEGER NOT NULL DEFAULT 0 CHECK (consulted_count >= 0),
  absent_count INTEGER NOT NULL DEFAULT 0 CHECK (absent_count >= 0),
  cancelled_count INTEGER NOT NULL DEFAULT 0 CHECK (cancelled_count >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Appointments (Future + Today's Queue + Last 3 Completed Hot Window)
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  doctor_id UUID NOT NULL REFERENCES doctors(id),
  patient_id UUID NOT NULL REFERENCES patients(id),
  service_type_id UUID NOT NULL REFERENCES service_types(id),
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  status appointment_status NOT NULL DEFAULT 'booked',
  stats_finalized BOOLEAN NOT NULL DEFAULT FALSE,  -- Guarantees idempotent counter updates!
  arrived_at TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (end_time > start_time),
  CONSTRAINT no_overlapping_doctor_appointments
    EXCLUDE USING gist (
      doctor_id WITH =,
      tstzrange(start_time, end_time, '[)') WITH &&
    )
    WHERE (status NOT IN ('cancelled', 'absent'))
);

-- 8. Consultations (Hot Window: Last 3 Completed Visits per Patient)
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id),
  patient_id UUID NOT NULL REFERENCES patients(id),
  appointment_id UUID NOT NULL UNIQUE REFERENCES appointments(id),
  doctor_id UUID NOT NULL REFERENCES doctors(id),
  tooth_or_area TEXT,
  diagnosis TEXT NOT NULL,
  treatment TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. High-Performance Composite & Partial Indexes (clinic_id first!)
CREATE INDEX idx_patients_clinic_name ON patients (clinic_id, full_name);
CREATE INDEX idx_patients_clinic_phone ON patients (clinic_id, phone);
CREATE INDEX idx_appointments_clinic_doctor_time
  ON appointments (clinic_id, doctor_id, start_time);
CREATE INDEX idx_appointments_patient_completed
  ON appointments (clinic_id, patient_id, start_time DESC)
  WHERE status = 'completed';
CREATE INDEX idx_appointments_live_queue
  ON appointments (clinic_id, doctor_id, start_time)
  WHERE status IN ('arrived', 'waiting', 'in_consultation');
CREATE INDEX idx_consultations_patient_recent
  ON consultations (clinic_id, patient_id, created_at DESC);
```

---

## 3. Idempotent Lifetime Counter Rules (Never Double-Count!)

A subtle bug happens if a doctor saves consultation notes twice and `consulted_count` jumps by `+2`. The `stats_finalized BOOLEAN` flag guarantees **strictly-once counting**:

```sql
CREATE OR REPLACE FUNCTION finalize_appointment_stats()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Only fire once when transitioning into a terminal state
  IF OLD.stats_finalized = FALSE
     AND NEW.status IN ('completed', 'absent', 'cancelled') THEN

    UPDATE patients
    SET
      attended_count  = attended_count  + CASE WHEN NEW.status = 'completed' OR NEW.arrived_at IS NOT NULL THEN 1 ELSE 0 END,
      consulted_count = consulted_count + CASE WHEN NEW.status = 'completed' THEN 1 ELSE 0 END,
      absent_count    = absent_count    + CASE WHEN NEW.status = 'absent'    THEN 1 ELSE 0 END,
      cancelled_count = cancelled_count + CASE WHEN NEW.status = 'cancelled' THEN 1 ELSE 0 END
    WHERE id = NEW.patient_id AND clinic_id = NEW.clinic_id;

    NEW.stats_finalized := TRUE;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_finalize_appointment_stats
BEFORE UPDATE OF status ON appointments
FOR EACH ROW
EXECUTE FUNCTION finalize_appointment_stats();
```

---

## 4. Safe Transactional Keep-Last-3 Pruning SQL

Runs cleanly inside **one atomic transaction** (either nightly via Supabase `pg_cron` at `02:00 AM` or right after a 4th consultation completes). Notice that:
1. Only `status = 'completed'` appointments **that have a saved consultation** are ranked (`ROW_NUMBER() > 3`).
2. **Future appointments are never touched.**
3. **Consultations are deleted first, then linked appointments** — never relying blindly on `ON DELETE CASCADE`.
4. **Patient lifetime counters remain untouched forever.**

```sql
-- Nightly Retention Job (runs inside a single atomic transaction)
BEGIN;

WITH ranked_visits AS (
  SELECT
    c.id AS consultation_id,
    c.appointment_id,
    c.clinic_id,
    c.patient_id,
    ROW_NUMBER() OVER (
      PARTITION BY c.clinic_id, c.patient_id
      ORDER BY a.start_time DESC, c.id DESC
    ) AS visit_rank
  FROM consultations c
  JOIN appointments a ON a.id = c.appointment_id
  WHERE a.status = 'completed'
),
to_prune AS (
  SELECT consultation_id, appointment_id
  FROM ranked_visits
  WHERE visit_rank > 3
),
deleted_consultations AS (
  DELETE FROM consultations c
  USING to_prune p
  WHERE c.id = p.consultation_id
  RETURNING p.appointment_id
)
DELETE FROM appointments a
USING deleted_consultations d
WHERE a.id = d.appointment_id
  AND a.status = 'completed'
  AND a.start_time < now();

COMMIT;
```

> [!WARNING]
> **Optional Cold Archive Insert Step (Recommended for Commercial Production):**
> If a clinic sets `retention_mode = 'archive_then_prune'`, insert the `to_prune` rows into an encrypted `medical_archive` table (or export to encrypted cold storage) inside the **exact same transaction** right before `DELETE FROM consultations`!

---

## 5. Quantified Storage Savings (Keep Last 3)

| Metric (10,000 Patients × 20 Visits Each) | Keep All in Hot DB | Keep Last 3 Hot Policy | Difference |
|---|---:|---:|---:|
| **Active `appointments` rows** | `200,000` | `30,000` | **`-85%` (`170,000` fewer)** |
| **Active `consultations` rows** | `200,000` | `30,000` | **`-85%` (`170,000` fewer)** |
| **Estimated Storage (incl. 1.5x Index Overhead)** | `~1,025 MB` | `~154 MB` | **`~871 MB saved`** |
| **Lifetime Counter Overhead (`patients`)** | `0 KB` | `~200 KB` | Negligible (`20 bytes/pt`) |

---

> [!TIP]
> **Continue to [`Chapter 06 — Capacity Simulation & Scaling`](../06-capacity-simulation-and-scaling/README.md)** to see the complete Daily, Monthly, and Yearly math proving how this system performs on Supabase Free, Pro, and 100+ Clinics.
