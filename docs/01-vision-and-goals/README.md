# 01 · Vision, Solo-Dentist Requirements & Clinical Goals

> **Scope:** Strictly **ONE solo dentist clinic** (`1` doctor, `1` dental chair, `1` calendar) engineered to run reliably on **fixed `$0` disposable server hardware** while eliminating booking chaos, inaccurate wait times, emergency rescheduling panic, and missing patient history.

![Solo Dentist System Overview](../../assets/diagrams/01-system-overview.svg)

---

## 1. The 5 Core Requirements Built Into Every Layer

1. **Strictly One Solo Dentist:** Zero multi-clinic or multi-doctor database overhead — one clean schedule, one approval queue, one daily patient cap, and one emergency pause switch.
2. **Self-Learning Treatment Duration Engine (`EWMA`):**
   - The dentist publishes the exact dental issues/treatments his clinic handles along with an initial seed duration (`initial_duration_min`).
   - Every patient selects their dental issue **before** picking an appointment slot.
   - Every time the dentist completes a visit (`completed_at - started_at`), PostgreSQL updates `treatments.learned_avg_min` in **`O(1)`** using a running average (first 10 visits) then Exponential Weighted Moving Average (`0.80·old + 0.20·actual`) with outlier filtering (`< 3 min` or `> 2.5× avg`).
3. **Doctor Approval & Atomic Counter-Proposal:**
   - Patients see real open slots matching their chosen treatment's learned duration and submit a booking request (`pending_approval`, temporarily protected by `btree_gist`).
   - The dentist reviews requests and clicks **Accept**, **Propose Another Available Time** (atomic 1-transaction slot swap), or **Decline**.
4. **Daily Patient Cap + Planned Day-Off + 🚨 Emergency Freeze & Auto-Reschedule:**
   - The dentist sets `max_patients_per_day` (enforced atomically via `pg_advisory_xact_lock`).
   - Planned days off block future bookings cleanly.
   - If a sudden personal/family emergency happens, **1 tap** freezes ALL new bookings immediately (`booking_frozen = TRUE`), places uncompleted visits into `paused_by_emergency` preserving exact chronological order, and issues **no new times until the dentist returns**. Clicking **✅ Resume Work** cascades every paused patient cleanly into the earliest valid open slots!
5. **Fixed Disposable Server Hardware Discipline (`$0` Budget):**
   - Architected around exact hardware limits (`500 MB` DB Disk, `500 MB` RAM / `2 ARM vCPU`, `5 GB/mo` Bandwidth, `1 GB` File Vault, `200` Live Sockets, `2M` Realtime Msgs, `500k` Compute) — with `$0` GitHub Actions daily keep-alive pings and nightly encrypted `pg_dump` backups!

---

## 2. Next Reading

- 👉 [Real Solo-Clinic Stories (Approval, Counter-Offer, EWMA Learning & Emergency Freeze)](user-journeys.md)
