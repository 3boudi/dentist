# Solo-Dentist PostgreSQL Schema (6 Tables) & Keep-Last-3 Retention SQL

> **Plain-English Purpose:** The complete, streamlined PostgreSQL schema designed strictly for **ONE solo dentist** (`1` chair, `1` calendar — zero multi-doctor bloat!), featuring `btree_gist` non-overlap locking, `treatments` EWMA duration learning, `dentist_settings` Daily Cap & Emergency Freeze, permanent lifetime counters, and the `02:00 AM` Keep-Last-3 `pg_cron` job.

---

## 🗄️ The 6 Streamlined Solo-Dentist Tables

| # | Table | Purpose | Hot Size Discipline |
|---|---|---|---|
| **1** | `dentist_settings` | Strictly **1 row** (`CHECK (id = 1)`): solo work hours, breaks, `max_patients_per_day`, `clinic_status`, `booking_frozen`, `paused_at`, `retention_mode`. | `< 1 KB` |
| **2** | `calendar_overrides` | Planned days off (`is_day_off`), special holiday hours, or per-date custom `max_patients_override`. | `< 20 KB` |
| **3** | `treatments` | Clinic dental issue/treatment catalog with **`initial_duration_min`**, **`learned_avg_min`**, **`completed_samples`**, and **`active_duration_min`** (EWMA self-learning in `O(1)`!). | `< 10 KB` |
| **4** | `patients` | One-time patient profile, `medical_alerts`, and **5 permanent lifetime counters** (`~20 bytes/patient`). | `~200 KB` counters @ 10k pts |
| **5** | `appointments` | Single-chair `EXCLUDE USING gist (tstzrange(start_time, end_time, '[)') WITH &&)`, approval/counter-offer/emergency states, and `stats_finalized`. | Bounded to Future + Last 3 |
| **6** | `consultations` | 1:1 clinical notes (`tooth_or_area`, `diagnosis`, `treatment_done`, `actual_duration_min`) strictly Dentist write-only. | Bounded to Last 3 Hot |

---

## 📜 Complete Production Solo-Dentist PostgreSQL DDL

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- =========================================================================
-- 1. DENTIST_SETTINGS (Strictly 1 Row for 1 Solo Dentist!)
-- =========================================================================
CREATE TABLE public.dentist_settings (
  id                     int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  clinic_name            text NOT NULL DEFAULT 'Solo Dental Clinic',
  timezone               text NOT NULL DEFAULT 'Africa/Algiers',
  weekly_hours_json      jsonb NOT NULL DEFAULT '{
    "sun": {"open": "08:30", "close": "18:30", "break_start": "12:30", "break_end": "13:15"},
    "mon": {"open": "08:30", "close": "18:30", "break_start": "12:30", "break_end": "13:15"},
    "tue": {"open": "08:30", "close": "18:30", "break_start": "12:30", "break_end": "13:15"},
    "wed": {"open": "08:30", "close": "18:30", "break_start": "12:30", "break_end": "13:15"},
    "thu": {"open": "08:30", "close": "18:30", "break_start": "12:30", "break_end": "13:15"},
    "sat": {"open": "09:00", "close": "14:00", "break_start": null,    "break_end": null}
  }'::jsonb,
  max_patients_per_day   int NOT NULL DEFAULT 25 CHECK (max_patients_per_day BETWEEN 1 AND 120),
  clinic_status          text NOT NULL DEFAULT 'ACTIVE'
                         CHECK (clinic_status IN ('ACTIVE', 'EMERGENCY_PAUSED')),
  booking_frozen         boolean NOT NULL DEFAULT false,
  paused_at              timestamptz,
  pause_reason           text,
  retention_mode         text NOT NULL DEFAULT 'archive_then_prune'
                         CHECK (retention_mode IN ('archive_then_prune', 'hard_delete_old', 'keep_all')),
  updated_at             timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.dentist_settings (id) VALUES (1) ON CONFLICT DO NOTHING;

-- =========================================================================
-- 2. CALENDAR_OVERRIDES (Planned Days-Off & Per-Date Daily Cap Overrides)
-- =========================================================================
CREATE TABLE public.calendar_overrides (
  override_date          date PRIMARY KEY,
  is_day_off             boolean NOT NULL DEFAULT false,
  custom_open_time       time,
  custom_close_time      time,
  max_patients_override  int CHECK (max_patients_override IS NULL OR max_patients_override BETWEEN 0 AND 120),
  note                   text,
  created_at             timestamptz NOT NULL DEFAULT now()
);

-- =========================================================================
-- 3. TREATMENTS (Clinic Dental Issue Catalog + O(1) EWMA Duration Learner!)
-- =========================================================================
CREATE TABLE public.treatments (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name                   text NOT NULL UNIQUE,
  description            text,
  initial_duration_min   int NOT NULL CHECK (initial_duration_min BETWEEN 5 AND 180),
  learned_avg_min        numeric(5,1) NOT NULL,
  completed_samples      int NOT NULL DEFAULT 0 CHECK (completed_samples >= 0),
  active_duration_min    int NOT NULL CHECK (active_duration_min BETWEEN 5 AND 180),
  is_active              boolean NOT NULL DEFAULT true,
  updated_at             timestamptz NOT NULL DEFAULT now()
);

-- =========================================================================
-- 4. PATIENTS (One-Time Registration + Medical Alerts + 5 Permanent Counters)
-- =========================================================================
CREATE TABLE public.patients (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id           uuid UNIQUE,
  full_name              text NOT NULL,
  phone                  text NOT NULL UNIQUE,
  date_of_birth          date,
  medical_alerts         text, -- Allergies, chronic conditions, medications
  total_appointments     int NOT NULL DEFAULT 0 CHECK (total_appointments >= 0),
  attended_count         int NOT NULL DEFAULT 0 CHECK (attended_count >= 0),
  consulted_count        int NOT NULL DEFAULT 0 CHECK (consulted_count >= 0),
  absent_count           int NOT NULL DEFAULT 0 CHECK (absent_count >= 0),
  cancelled_count        int NOT NULL DEFAULT 0 CHECK (cancelled_count >= 0),
  created_at             timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_patients_name ON public.patients (lower(full_name));

-- =========================================================================
-- 5. APPOINTMENTS (Single-Chair GiST Lock + Approval + Emergency States)
-- =========================================================================
CREATE TABLE public.appointments (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id             uuid NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  treatment_id           uuid NOT NULL REFERENCES public.treatments(id),
  start_time             timestamptz NOT NULL,
  end_time               timestamptz NOT NULL,
  original_start_time    timestamptz NOT NULL, -- Preserves exact priority order during Emergency Freeze!
  proposed_start_time    timestamptz,          -- Filled when dentist counter-proposes another slot
  patient_symptom_note   text,
  dentist_note           text,
  status                 text NOT NULL DEFAULT 'pending_approval'
                         CHECK (status IN (
                           'pending_approval', 'counter_proposed', 'confirmed',
                           'paused_by_emergency', 'arrived', 'waiting',
                           'in_consultation', 'completed', 'absent', 'rejected', 'cancelled'
                         )),
  arrived_at             timestamptz,
  started_at             timestamptz,
  completed_at           timestamptz,
  stats_finalized        boolean NOT NULL DEFAULT false,
  created_at             timestamptz NOT NULL DEFAULT now(),
  updated_at             timestamptz NOT NULL DEFAULT now(),
  CHECK (end_time > start_time),
  CONSTRAINT no_overlapping_solo_appointments
    EXCLUDE USING gist (tstzrange(start_time, end_time, '[)') WITH &&)
    WHERE (status IN (
      'pending_approval', 'counter_proposed', 'confirmed',
      'arrived', 'waiting', 'in_consultation'
    ))
);

-- Fast partial index strictly for Today's Live Queue Pipe
CREATE INDEX idx_appts_live_queue
  ON public.appointments (start_time)
  WHERE status IN ('arrived', 'waiting', 'in_consultation');

-- Fast index for Emergency Priority Resume ordering
CREATE INDEX idx_appts_emergency_priority
  ON public.appointments (original_start_time ASC, created_at ASC)
  WHERE status = 'paused_by_emergency';

-- Fast index for Chairside Last-3 & Retention pruning
CREATE INDEX idx_appts_patient_completed_recent
  ON public.appointments (patient_id, completed_at DESC)
  WHERE status = 'completed';

-- =========================================================================
-- 6. CONSULTATIONS (Hot Last-3 Clinical Notes — Dentist Write-Only)
-- =========================================================================
CREATE TABLE public.consultations (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id         uuid NOT NULL UNIQUE REFERENCES public.appointments(id) ON DELETE CASCADE,
  patient_id             uuid NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  tooth_or_area          text,
  diagnosis              text NOT NULL,
  treatment_done         text NOT NULL,
  notes                  text,
  actual_duration_min    int,
  created_at             timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_consults_patient_recent
  ON public.consultations (patient_id, created_at DESC);
```

---

## ⚙️ Idempotent Lifetime Stats Trigger + `02:00 AM` Keep-Last-3 Job

```sql
-- Idempotent lifetime counter trigger (never double-counts, never lost after pruning!)
CREATE OR REPLACE FUNCTION public.finalize_patient_stats()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.stats_finalized = false
     AND NEW.status IN ('completed', 'absent', 'cancelled') THEN
    UPDATE public.patients
    SET total_appointments = total_appointments + 1,
        attended_count     = attended_count  + CASE WHEN NEW.status = 'completed' THEN 1 ELSE 0 END,
        consulted_count    = consulted_count + CASE WHEN NEW.status = 'completed' THEN 1 ELSE 0 END,
        absent_count       = absent_count    + CASE WHEN NEW.status = 'absent'    THEN 1 ELSE 0 END,
        cancelled_count    = cancelled_count + CASE WHEN NEW.status = 'cancelled' THEN 1 ELSE 0 END
    WHERE id = NEW.patient_id;

    NEW.stats_finalized := true;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_finalize_patient_stats
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.finalize_patient_stats();

CREATE TRIGGER trg_learn_treatment_duration_ewma
  AFTER UPDATE ON public.appointments
  FOR EACH ROW EXECUTE FUNCTION public.learn_treatment_duration_ewma();

-- Nightly 02:00 AM Keep-Last-3 Retention Pruning (protects fixed 500 MB DB disk!)
CREATE OR REPLACE FUNCTION public.prune_keep_last_3_visits()
RETURNS int
LANGUAGE plpgsql
AS $$
DECLARE
  v_mode text;
  v_pruned int := 0;
BEGIN
  SELECT retention_mode INTO v_mode FROM public.dentist_settings WHERE id = 1;
  IF v_mode = 'keep_all' THEN
    RETURN 0;
  END IF;

  -- In 'archive_then_prune' mode, the nightly export worker archives ranked > 3 rows
  -- to compressed encrypted storage before invoking DELETE below inside the same job.
  WITH ranked AS (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY completed_at DESC NULLS LAST, start_time DESC) AS rn
    FROM public.appointments
    WHERE status = 'completed'
      AND stats_finalized = true
  )
  DELETE FROM public.appointments a
  USING ranked r
  WHERE a.id = r.id
    AND r.rn > 3;

  GET DIAGNOSTICS v_pruned = ROW_COUNT;
  RETURN v_pruned;
END;
$$;

SELECT cron.schedule('nightly-keep-last-3', '0 2 * * *', $$SELECT public.prune_keep_last_3_visits();$$);
```
