# Zero-Conflict Proof — Preventing Double-Bookings Atomically

> **In One Minute:** Checking *"Is 10:00 AM free?"* in your frontend or API code is **not enough** — two users clicking in the same millisecond will both pass the check and create a double-booking! The bulletproof solution is a **PostgreSQL `btree_gist` Exclusion Constraint inside an ACID Transaction** that makes overlapping appointments physically impossible.

---

## 1. The Race Condition (Why Naive Code Fails)

Imagine **Ahmed** and **Sarah** (or 100 patients!) open the booking page and click **`10:00 – 10:15 AM`** at the exact same millisecond (`t = 0.001s`):

```mermaid
sequenceDiagram
    actor Ahmed as Patient #1 (Ahmed)
    actor Sarah as Patient #2 (Sarah)
    participant API as Backend API
    participant DB as PostgreSQL (btree_gist Lock)

    par Exact same millisecond (t = 0.001s)
        Ahmed->>API: POST /book (Dr. Karim, 10:00-10:15)
        Sarah->>API: POST /book (Dr. Karim, 10:00-10:15)
    end

    API->>DB: BEGIN TX #1 -> INSERT [10:00, 10:15)
    API->>DB: BEGIN TX #2 -> INSERT [10:00, 10:15)

    Note over DB: GiST index acquires exclusive range lock on doctor_id + tstzrange

    DB-->>API: TX #1 COMMITTED ✓ (Ahmed wins!)
    DB-->>API: TX #2 ERROR 23P01 exclusion_violation × (Sarah blocked!)

    API-->>Ahmed: 201 Created — "Confirmed: 10:00 AM!"
    API-->>Sarah: 409 Conflict — "10:00 was just booked. Next open slot: 10:15 AM"
```

### Why Frontend or `SELECT` + `INSERT` Checks Fail
If you only run `SELECT count(*) ...` then `INSERT ...` in application code:
1. Both Ahmed and Sarah read `count = 0` at `t = 0.001s`.
2. Both think the slot is free.
3. Both execute `INSERT` at `t = 0.004s` → **double-booking created!**

---

## 2. The Production PostgreSQL Solution (`btree_gist` Exclusion Constraint)

PostgreSQL has a native superpower built specifically for time-range non-overlap: **`EXCLUDE USING gist`**.

```sql
-- 1. Enable btree_gist once per database (built into PostgreSQL & Supabase)
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 2. Enforce zero overlapping active appointments per doctor
ALTER TABLE appointments
  ADD CONSTRAINT no_overlapping_doctor_appointments
  EXCLUDE USING gist (
    doctor_id WITH =,
    tstzrange(start_time, end_time, '[)') WITH &&
  )
  WHERE (status NOT IN ('cancelled', 'absent'));
```

### Why Every Detail in Those 7 Lines Matters
1. **`[)` Half-Open Range:** `[10:00, 10:15)` and `[10:15, 10:30)` **do not overlap**! Back-to-back dental appointments touch cleanly at `10:15` without false conflicts.
2. **`WITH &&` Overlap Operator:** Catches *every* overlap case — exact match (`10:00–10:15` vs `10:00–10:15`), partial overlap (`10:00–10:30` vs `10:15–10:30`), and enclosed overlap (`09:45–10:30` vs `10:00–10:15`).
3. **`WHERE (status NOT IN ('cancelled', 'absent'))`:** If Ahmed cancels his `10:00 AM` slot, PostgreSQL immediately releases that interval so another patient can book `10:00 AM` — while preserving the cancelled row for audit/counters.
4. **Database-Speed Guarantee:** Uses a GiST index directly inside PostgreSQL (~1–3 ms per insert), completely independent of internet speed, browser reloads, or multiple server instances.

---

## 3. Complete Atomic Booking Function (`book_appointment`)

Wrapping validation + insert + counter increment inside a single PostgreSQL RPC function ensures **all-or-nothing** consistency:

```sql
CREATE OR REPLACE FUNCTION book_appointment(
  p_clinic_id UUID,
  p_doctor_id UUID,
  p_patient_id UUID,
  p_service_type_id UUID,
  p_start_time TIMESTAMPTZ
) RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_duration_min INTEGER;
  v_end_time TIMESTAMPTZ;
  v_appointment_id UUID;
BEGIN
  -- 1. Look up official treatment duration (never trust client-sent duration)
  SELECT duration_minutes INTO v_duration_min
  FROM service_types
  WHERE id = p_service_type_id
    AND clinic_id = p_clinic_id
    AND is_active = TRUE;

  IF v_duration_min IS NULL THEN
    RAISE EXCEPTION 'Invalid or inactive service type';
  END IF;

  v_end_time := p_start_time + make_interval(mins => v_duration_min);

  -- 2. Verify slot falls inside doctor's working hours and not inside a break
  --    (checked via doctor_schedules / doctor_breaks helper)

  -- 3. Atomic insert: PostgreSQL EXCLUDE constraint rejects any overlap (SQLSTATE 23P01)
  INSERT INTO appointments (
    clinic_id, doctor_id, patient_id, service_type_id,
    start_time, end_time, status
  )
  VALUES (
    p_clinic_id, p_doctor_id, p_patient_id, p_service_type_id,
    p_start_time, v_end_time, 'booked'
  )
  RETURNING id INTO v_appointment_id;

  -- 4. Increment patient's lifetime total_bookings atomically
  UPDATE patients
  SET total_bookings = total_bookings + 1
  WHERE id = p_patient_id AND clinic_id = p_clinic_id;

  RETURN v_appointment_id;
EXCEPTION
  WHEN exclusion_violation THEN
    RAISE EXCEPTION 'SLOT_ALREADY_TAKEN' USING ERRCODE = '23P01';
END;
$$;
```

---

## 4. How We Prove It Works Before Launch

> [!IMPORTANT]
> **First Engineering Milestone Test:**
> Before designing fancy UI screens, run a **100-concurrent-user stress test** (using `k6` or a Python async script) firing `100` simultaneous `book_appointment(...)` calls for the **exact same doctor and `10:00 AM` slot**:
> - **Expected Pass Condition:** Exactly **`1`** request returns `201 Created`, **`99`** requests return `409 SLOT_ALREADY_TAKEN`, and `SELECT count(*) FROM appointments WHERE start_time = '10:00'` equals **`1`**.

---

> [!TIP]
> **Continue to [`Chapter 04 — Live Queue & Real-Time Sync`](../04-live-queue-and-realtime-sync/README.md)** to see how checked-in patients move through today's waiting room with live dynamic wait times.
