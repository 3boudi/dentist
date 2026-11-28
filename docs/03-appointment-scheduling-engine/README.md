# 03 · Smart Scheduling Engine: Adaptive EWMA Durations, Doctor Approval, Daily Cap & Emergency Auto-Shift

> **Plain-English Purpose:** How our **1-solo-dentist scheduling engine** generates accurate open slots using the dentist's self-learned speed per treatment, gives the dentist full Accept / Counter-Propose / Decline control, enforces a strict daily patient cap, and freezes + auto-reschedules everything gracefully during a personal emergency.

![Adaptive Scheduling, Approval, Daily Cap & Emergency Freeze](../../assets/diagrams/02-zero-conflict-scheduling.svg)

---

## 🧠 Engine 1A · Self-Learning Adaptive Treatment Duration (`treatments` + EWMA)

Every dentist works at their own real pace. Instead of forcing fixed guesses forever, the clinic maintains a **Treatment / Dental Issue Catalog (`treatments`)** that learns continuously from completed visits in **`O(1)` time and `0` extra storage rows**:

1. **Patient picks their dental issue first:** Before seeing open calendar slots, the patient selects their issue/treatment (e.g. *Checkup*, *Scaling*, *Composite Filling*, *Root Canal*, *Extraction*).
2. **Initial seed estimate (`initial_duration_min`):** For the very first `4` visits of a treatment, slot generation uses the dentist's initial estimate (e.g. `30 min`).
3. **Automatic learning on Finish Visit:** When the dentist taps **Start Visit** (`started_at`) and **Finish Visit** (`completed_at`), a PostgreSQL trigger computes `actual_min = EXTRACT(EPOCH FROM (completed_at - started_at)) / 60.0`:
   - **Outlier guard:** Ignores obvious mistakes (`actual_min < 3` or `actual_min > 2.5 × current_avg`, e.g., forgetting to click Finish until evening!).
   - **Visits 1–10:** Exact running average (`(old_avg × n + actual_min) / (n + 1)`).
   - **Visits 11+:** Exponential Weighted Moving Average (**EWMA**, `α = 0.20`):
     $$\text{learned\_avg}_{\text{new}} = 0.80 \cdot \text{learned\_avg}_{\text{old}} + 0.20 \cdot \text{actual\_min}$$
4. **Clean 5-minute slot snapping:** Once `completed_samples >= 5`, `active_duration_min = CEIL(learned_avg_min / 5.0) * 5`. For example, if Root Canals average `31.6 min`, open slots automatically reserve `35 min` — preventing afternoon domino delays!

---

## ✅ Engine 1B · Doctor Approval & Atomic Counter-Proposal Workflow

Unlike blind auto-booking systems where a solo dentist wakes up to an awkward schedule, every online request gives the dentist **complete control with zero double-booking risk**:

```mermaid
stateDiagram-v2
    [*] --> pending_approval : Patient picks treatment + free slot (GiST Hold + Daily Cap Lock)
    pending_approval --> confirmed : Dentist Accepts
    pending_approval --> rejected : Dentist Declines (Slot Released Immediately)
    pending_approval --> counter_proposed : Dentist Proposes Another Open Slot (Atomic Swap!)
    counter_proposed --> confirmed : Patient 1-Tap Accepts New Time
    counter_proposed --> cancelled : Patient Declines (Slot Released Immediately)
    confirmed --> paused_by_emergency : 🚨 Dentist Taps Emergency Freeze
    pending_approval --> paused_by_emergency : 🚨 Dentist Taps Emergency Freeze
    paused_by_emergency --> confirmed : ✅ Dentist Clicks Resume -> Earliest Priority Slot Assigned
```

- **Pending Slot Hold:** While a request waits in `pending_approval`, PostgreSQL `btree_gist` holds that slot so no second patient can claim it (held until the dentist responds).
- **Atomic Counter-Proposal (`counter_propose_appointment`):** If the dentist prefers a different open slot, PostgreSQL releases the old slot and locks the new slot **inside one ACID transaction** — making race collisions impossible even during counter-offers!

---

## 🛡️ Engine 1C · Atomic Daily Patient Cap (`max_patients_per_day`) & Planned Days-Off

- **Daily Cap (`dentist_settings.max_patients_per_day`):** Suppose the solo dentist decides he wants at most `25` patients per day (`calendar_overrides.max_patients_override` can set a higher or lower limit for a specific date).
- **Concurrency Safety:** Counting active rows and inserting a booking without locking has a classic race bug (two patients both see `24 / 25` and both insert `25` & `26`!). Our `request_appointment()` RPC calls `pg_advisory_xact_lock(hashtext(p_day::text))` inside the transaction — serializing only requests targeting that exact calendar date for `< 2 ms` so the daily cap can **never** be exceeded!
- **Planned Day-Off (`calendar_overrides.is_day_off = TRUE`):** Blocks future dates immediately before anyone books them (or uses the same priority shift engine if marked off after patients have booked).

---

## 🚨 Engine 1D · 1-Click Emergency Freeze & Atomic Priority Auto-Reschedule

When a solo dentist faces a sudden personal/family emergency, **no phone-call chaos and no fake guessed return times**:

| Phase | Action | What Happens Inside PostgreSQL (1 ACID Transaction) |
|---|---|---|
| **Phase 1: 🚨 Freeze** | Dentist clicks **Emergency Freeze** (`trigger_emergency_freeze()`) | 1. Sets `dentist_settings.clinic_status = 'EMERGENCY_PAUSED'` and `booking_frozen = TRUE`.<br>2. **ALL new online booking requests are immediately rejected** (`CLINIC_FROZEN`) with a calm notice.<br>3. Moves all uncompleted appointments from `now()` onward (`confirmed`, `pending_approval`, `counter_proposed`) into `status = 'paused_by_emergency'`, preserving `original_start_time`.<br>4. Sends affected patients an instant alert: *"Clinic paused — your priority spot is saved. No new time is issued until the doctor returns."* |
| **Phase 2: ✅ Resume** | Dentist returns, picks resume date/time, clicks **Resume Work** (`resume_from_emergency(p_resume_at)`) | 1. Queries all `paused_by_emergency` appointments strictly ordered by **`original_start_time ASC`** (first booked keeps first priority!).<br>2. Walks open intervals starting at `p_resume_at`, respecting work hours, breaks, planned days-off, EWMA `active_duration_min`, **`max_patients_per_day`**, and `btree_gist`.<br>3. Assigns each patient their earliest valid open slot (`status = 'confirmed'`), records old vs. new time, and fires an instant notification with a 1-tap **"Need another time?"** button.<br>4. Sets `clinic_status = 'ACTIVE'` and `booking_frozen = FALSE` — reopening bookings cleanly! |

---

## 🔗 Full Production SQL Proofs

- Read every production PostgreSQL function (`request_appointment`, `counter_propose_appointment`, `update_treatment_ewma`, `trigger_emergency_freeze`, `resume_from_emergency`) and the 100-click race proof in [Conflict Prevention & SQL Proofs (`conflict-prevention.md`)](conflict-prevention.md)
