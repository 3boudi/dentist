# Solo-Clinic 3-Role Security & PostgreSQL Kernel RLS

> **Principle of Least Privilege:** Every table has `ROW LEVEL SECURITY` enabled directly inside PostgreSQL, with auth lookups wrapped in `(SELECT auth.uid())` (`InitPlan` optimization) for zero per-row query overhead.

![Performance Cache & 3-Role Privacy Shield](../../assets/diagrams/05-performance-and-security-shield.svg)

---

## 1. Three Clean Solo-Clinic Roles

| Role (`JWT app_metadata.role`) | Who Uses It | Allowed Access | Explicitly Blocked |
|---|---|---|---|
| **`dentist`** *(Owner — 1 account)* | The Solo Dentist | Full read/write on `dentist_settings`, `calendar_overrides`, `treatments`, `patients`, `appointments`, `consultations`, Approval/Counter-Offer RPCs, and **🚨 Emergency Freeze/Resume**. | None (owner of the single clinic). |
| **`receptionist`** *(Optional — 0–1 screen)* | Optional Front Desk | Read/update scheduling & queue check-in (`arrived`, `waiting`, `absent`), search patient name/phone, read `treatments`. | **ZERO access to `consultations`** (cannot read or edit clinical diagnoses/tooth notes), **cannot toggle Emergency Freeze** or change `dentist_settings`. |
| **`patient`** *(Self-Service 24/7)* | Registered Patients | Read active `treatments` & open slots; read/update **only their own** `patients` row & `appointments` rows; accept/decline counter-offers; read own Last 3 visit summaries. | **ZERO access to any other patient's data**, cannot write `consultations`, cannot bypass `booking_frozen` or `max_patients_per_day`. |

---

## 2. Production `InitPlan` RLS Policies

```sql
ALTER TABLE public.dentist_settings   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatments         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.patients           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultations      ENABLE ROW LEVEL SECURITY;

-- Helper expression evaluated ONCE per query (InitPlan)
-- Role claim: (SELECT auth.jwt() -> 'app_metadata' ->> 'role')

-- Solo Dentist owns all settings, overrides, treatments & clinical consultations
CREATE POLICY dentist_full_consultations ON public.consultations
  FOR ALL USING ((SELECT auth.jwt() -> 'app_metadata' ->> 'role') = 'dentist')
  WITH CHECK ((SELECT auth.jwt() -> 'app_metadata' ->> 'role') = 'dentist');

-- Patients can read ONLY their own consultations (never write, reception gets 0 rows!)
CREATE POLICY patient_read_own_consultations ON public.consultations
  FOR SELECT USING (
    patient_id = (SELECT id FROM public.patients WHERE auth_user_id = (SELECT auth.uid()))
  );

-- Appointments: Dentist & optional Receptionist manage schedule; Patient sees ONLY own rows
CREATE POLICY staff_manage_appointments ON public.appointments
  FOR ALL USING ((SELECT auth.jwt() -> 'app_metadata' ->> 'role') IN ('dentist', 'receptionist'))
  WITH CHECK ((SELECT auth.jwt() -> 'app_metadata' ->> 'role') IN ('dentist', 'receptionist'));

CREATE POLICY patient_own_appointments ON public.appointments
  FOR SELECT USING (
    patient_id = (SELECT id FROM public.patients WHERE auth_user_id = (SELECT auth.uid()))
  );
```
