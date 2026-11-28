# Real Solo-Clinic Daily Stories (End-to-End Journeys)

Follow **four real scenarios** showing how a patient and a solo dentist interact with the system from midnight booking to chair completion and sudden emergencies.

---

## Story 1 · Patient Picks Dental Problem & Dentist Counter-Proposes a Better Time
1. **22:15 (Home):** Nadia opens the clinic web portal (loaded from CDN = `0 KB` DB bandwidth), logs into her one-time profile, and selects **"Severe Molar Pain / Root Canal"** from the clinic's treatment catalog.
2. **EWMA Slot Display:** Because the dentist's learned average for Root Canal is now `38 min` (rounded to `40 min` slot block), the calendar shows only `40-minute` open windows on days below `max_patients_per_day`.
3. **Request Held:** Nadia requests `Thursday 16:00` and adds a note (*"upper right molar throbbing"*). PostgreSQL checks `booking_frozen = false`, acquires the daily-cap advisory lock, and inserts `pending_approval` protected by `btree_gist`.
4. **08:10 Next Morning (Dentist Chair):** The solo dentist sees Nadia's request in his Approval Inbox. He prefers to do long root canals in the morning, sees `Thursday 10:00` is free, and taps **🔄 Propose 10:00**.
5. **Atomic Swap:** Inside **one SQL transaction**, PostgreSQL releases `16:00`, locks `10:00` (`status = 'counter_proposed'`), and pushes a Scoped Broadcast alert to `patient:{nadia}:status`.
6. **1-Tap Confirm:** Nadia receives the alert on her phone, taps **✅ Accept 10:00**, and her appointment becomes `confirmed`!

---

## Story 2 · Finishing a Visit Teaches the EWMA Duration Engine
1. **10:02:** Nadia checks in → enters Today's Live Queue Pipe → sits in the chair. The dentist's screen loads her red **Penicillin allergy banner**, her **5 permanent reliability counters**, and her **Last 3 visits** in `<100 ms`.
2. **10:04 → 10:44 (`40 min` actual):** Dentist clicks **Start Treatment** (`started_at`) and **Finish & Save Notes** (`completed_at`).
3. **Instant `O(1)` Learning:** PostgreSQL computes `actual = 40 min`, validates it isn't an outlier, updates `treatments.learned_avg_min = 0.80 * 38.0 + 0.20 * 40.0 = 38.4 min` (`active_duration_min = 40 min`), increments `patients.attended_count` & `consulted_count`, and pushes an updated ETA to waiting patients `#2` and `#3`!

---

## Story 3 · 🚨 Sudden Emergency Freeze → Zero Chaos → ✅ Resume Auto-Shift
1. **11:15 (Emergency):** An urgent family emergency forces the solo dentist to close the clinic immediately for an unknown number of days.
2. **1-Click Freeze:** The dentist taps **🚨 Emergency Freeze Clinic**. Inside one atomic transaction:
   - `dentist_settings.booking_frozen` becomes `TRUE` (all new online booking requests are immediately blocked with a clear clinic-paused notice).
   - All `16` remaining uncompleted appointments (`confirmed`, `pending_approval`, `counter_proposed`) from `now()` onward switch to `status = 'paused_by_emergency'`, keeping their exact `original_start_time` priority order.
   - Every affected patient receives an immediate notification: *"The clinic is temporarily paused due to an emergency. Your priority spot is safely saved — you will receive your exact new appointment time as soon as the dentist returns."* **No guessed or invalid times are issued while the dentist is away!**
3. **2 Days Later (Ready to Return):** The dentist selects `Sunday 08:30` and taps **✅ Resume Work**.
4. **Priority Auto-Shift Cascade:** Inside one transaction, `resume_from_emergency('Sunday 08:30')` walks all `16` paused patients in `original_start_time ASC` order, assigns each patient their earliest valid open slot respecting work hours, breaks, planned days off, EWMA learned durations, `max_patients_per_day`, and `btree_gist`, marks them `confirmed`, notifies each patient (with a 1-tap *"Need another time?"* button), and reopens online bookings!

---

## Story 4 · Daily Cap Reached Cleanly (Zero Overbooking)
- The dentist set `max_patients_per_day = 25`. Once 25 active slots exist on Monday, Tuesday automatically becomes the earliest available day — and even if 20 patients submit Monday's 25th slot at the exact same millisecond, `pg_advisory_xact_lock` admits strictly **1** and returns `DAILY_CAP_REACHED` to the other 19!
