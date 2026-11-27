# Daily User Journeys — A Real Day Inside the Clinic

> **In One Minute:** Follow four real people — **Ahmed (Patient)**, **Nadia (Receptionist)**, **Dr. Karim (Dentist)**, and **Youssef (Clinic Admin)** — to see exactly how every piece of the system works together without technical jargon.

---

## Journey 1 — Ahmed Books a Dental Slot at 3:00 AM (24/7 Self-Service)

Neither Dr. Karim nor Nadia needs to keep an app open overnight.

```mermaid
sequenceDiagram
    actor Ahmed as Ahmed (Phone · 03:00 AM)
    participant Web as 24/7 Booking Portal
    participant DB as PostgreSQL (Atomic Lock)
    participant Desk as Receptionist Dashboard (08:00 AM)

    Ahmed->>Web: Logs in (profile already saved — no re-typing!)
    Ahmed->>Web: Selects Dr. Karim + "Root Canal (30 min)" + Nov 5
    Web->>DB: Fetch open 30-min intervals inside work hours
    DB-->>Web: Shows only valid free slots (10:00, 10:45, 14:00)
    Ahmed->>Web: Taps 10:00 – 10:30 AM
    Web->>DB: Atomic Transaction + EXCLUDE lock
    DB-->>Web: ✓ Confirmed instantly (Slot #4821)
    Note over Desk: 08:00 AM — Nadia opens dashboard
    Desk->>DB: Loads today's schedule
    DB-->>Desk: Ahmed's 10:00 AM booking is already synced!
```

1. Ahmed already registered once — his name and phone number are stored in his **Patient Profile**.
2. He picks his dentist, treatment type (*Root Canal — 30 min*), and day.
3. He **cannot** pick a random impossible time like `10:07 AM` or a break window; the portal shows only open slots that genuinely fit 30 minutes.
4. PostgreSQL locks `10:00–10:30` atomically and confirms it immediately.
5. Ahmed can reopen his account at any time to confirm or cancel his appointment.

---

## Journey 2 — Nadia Runs the Morning Waiting Room Without Chaos

At `08:00 AM`, Nadia opens the **Receptionist Dashboard**:

- **Future bookings** for next week stay quietly in the **Appointments Calendar** — they do *not* clutter today's waiting room.
- When **Mohamed** walks in for his `09:45` checkup, Nadia clicks **Arrived** once.
- Mohamed enters **Today's Live Queue** with an exact position (`#2 Next Up`) and estimated wait time.
- If **Ahmed's** `10:00` root canal takes `40 minutes` instead of `30`, Nadia does **zero manual recalculation** — the Live Queue automatically shifts downstream ETAs by `+10 minutes` and notifies waiting patients on their phones.

---

## Journey 3 — Dr. Karim Treats a Patient in < 2 Seconds of Context

When Nadia marks Ahmed as ready and Dr. Karim clicks **Start Consultation**:

1. **Top Alert Banner:** Immediately flashes `⚠ Allergy: Penicillin · Mild Hypertension`.
2. **Reliability Counters:** Shows `20 Bookings · 15 Attended · 12 Consulted · 3 Absent · 2 Cancelled`.
3. **Last 3 Completed Visits:**
   - *14 Nov:* Tooth `#16` Root Canal Phase 1 — canal cleaned, temporary filling placed, *next step: permanent crown*.
   - *02 Oct:* Deep Scaling & Polishing.
   - *18 Aug:* Routine Checkup — early decay spotted on Tooth `#16`.
4. Dr. Karim completes the crown, types a short diagnosis/treatment note, and clicks **Finish Visit**.
5. Inside **one atomic database transaction**, the system:
   - Saves today's consultation & records exact end timestamp (updating live wait times for the queue),
   - Increments `attended_count` and `consulted_count` by `+1`,
   - Keeps the **latest 3 completed visits** hot and queues older historical rows according to the clinic's retention policy.

---

## Journey 4 — Youssef Reviews Clinic Performance & Quota Health

At the end of the week, Clinic Admin Youssef (and the SaaS Super Admin) checks a single clean analytics panel:

- **Average actual consultation time** per treatment type (e.g., if root canals average 38 min instead of 30 min, he updates the service duration to `40 min` so future schedules stay accurate!).
- **Average patient wait time** and peak crowding hours.
- **System Resource Health:** Real monthly `Database Size`, `Egress Bandwidth`, `Realtime Messages`, and `Peak Connections` — giving weeks of advance warning before needing a plan upgrade.

---

> [!TIP]
> **Continue to [`Chapter 02 — System Architecture`](../02-system-architecture/README.md)** to see how these journeys map to 3 clean backend engines and a scalable Multi-Tenant SaaS design.
