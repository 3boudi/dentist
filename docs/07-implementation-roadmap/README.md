# Chapter 07 — 5-Phase Implementation Roadmap (Single Clinic)

> **In One Minute:** Do **not** start by designing pretty landing pages! Build from the **inside out** — lock down the clean 6-table PostgreSQL schema, Role-Based RLS, and the zero-conflict Scheduling Engine *first*, prove it survives 100 simultaneous booking clicks, and then layer the Live Queue, Dentist Chair Profile, and polished UI on top of a rock-solid core.

---

## Build Sequence Overview

```mermaid
flowchart LR
    P1["Phase 1: DB Schema, Role RLS & Atomic Lock (Week 1)"] --> P2["Phase 2: Slot Generator & Patient Profiles (Week 2)"]
    P2 --> P3["Phase 3: Live Queue & Scoped Realtime (Week 3)"]
    P3 --> P4["Phase 4: Next.js Portals & Query Cache (Weeks 4–5)"]
    P4 --> P5["Phase 5: k6 Stress Test, Retention & Pro Launch (Week 6)"]
```

---

## Phase 1 — PostgreSQL Core, Role RLS & Zero-Conflict Lock *(Build First!)*

**Goal:** Prove that patient medical privacy and atomic conflict prevention are mathematically unbreakable before writing UI code.

- [ ] Provision Supabase project and run the clean single-clinic DDL from [`retention-and-database-schema.md`](../05-patient-profile-and-clinical-memory/retention-and-database-schema.md).
- [ ] Enable `btree_gist` and verify the `no_overlapping_doctor_appointments` exclusion constraint.
- [ ] Enable Role-Based Row Level Security (`RLS`) for `patient`, `receptionist`, `dentist`, and `clinic_manager`.
- [ ] Implement the `book_appointment(...)` atomic RPC and `finalize_appointment_stats()` idempotent counter trigger.
- **✅ Gate to Move On:** Automated test passes: `100` concurrent calls for `10:00 AM` produce exactly **`1` confirmed row** and **`99` clean `409` rejections**, and a Patient JWT cannot view other patients or modify clinical notes.

---

## Phase 2 — Automated Work-Time Slot Engine & Patient Identity

**Goal:** Eliminate random scheduling and repetitive patient forms.

- [ ] Build `doctor_schedules`, breaks, overrides, and `service_types` (`10m / 15m / 30m / 45m`) settings for Clinic Manager.
- [ ] Build the dynamic **Available Slots API** (`Work Hours − Breaks − Booked Ranges >= service.duration_minutes`) across the 1–4 week booking window.
- [ ] Connect **Supabase Auth** so patients register once and automatically link to their `patients` profile.
- **✅ Gate to Move On:** Booking a `30m` Root Canal automatically hides `15m` gaps; cancelling a booked slot immediately re-opens it for other patients.

---

## Phase 3 — Live Queue Engine & Scoped Real-Time Broadcast

**Goal:** Separate today's waiting room from future appointments and keep every screen synced with zero polling.

- [ ] Implement the appointment status state machine (`booked → arrived → waiting → in_consultation → completed | absent | cancelled`) recording `arrived_at`, `started_at`, and `completed_at`.
- [ ] Build the dynamic ETA calculator blending planned service duration + rolling real visit averages.
- [ ] Wire **Supabase Realtime Broadcast** on scoped channels (`clinic:queue`, `doctor:{doctor_id}:room`, `patient:{patient_id}:status`).
- [ ] Add Background Job / Edge Function triggers for 24-hour booking reminders and *"Your turn is approaching — head to the clinic"* alerts.
- **✅ Gate to Move On:** Ending a consultation updates Receptionist, Dentist, and affected Patient screens in `< 500 ms` with zero polling requests.

---

## Phase 4 — Next.js Role Portals & High-Performance Client Shield

**Goal:** Deliver effortless, human-friendly interfaces for all 4 clinic roles while keeping network traffic tiny.

- [ ] **24/7 Patient Booking Portal:** Mobile-first slot picker, instant confirmation, "My Appointments" page, live queue ETA badge.
- [ ] **Receptionist Desk:** Today's schedule vs. Live Queue split view, 1-click Check-In, debounced (`400 ms`) patient search, cursor pagination.
- [ ] **Dentist Chair View:** Instant `< 100 ms` profile header with Medical Alerts banner, Lifetime Counters strip, **Last 3 Completed Visits** cards, and 1-click consultation note saver.
- [ ] **Clinic Manager Panel:** Schedule editor, average duration analytics, and live resource health (`DB MB`, `Egress`, `Connections`).
- [ ] Wrap all queries in **TanStack Query** with smart `staleTime` caching, lazy history loading, and exponential backoff WebSocket reconnection.
- **✅ Gate to Move On:** Rapid tab switching triggers `0` duplicate SQL queries; typing `"Ahmed"` triggers `1` debounced query.

---

## Phase 5 — Load Testing, Retention Compliance & Commercial Launch

**Goal:** Verify real-world performance under heavy load and launch reliably 24/7.

- [ ] Run **k6 load test** (`100` concurrent patients + `5` clinic staff + `100`-user race test).
- [ ] Verify Algerian dental record legal retention requirements and configure `clinic_settings.retention_mode` (`archive_then_prune` vs `hard_delete_old`), then enable the nightly `pg_cron` Keep-Last-3 job.
- [ ] Run a 30-day clinic trial and compare real Supabase Usage metrics against [`simulations/capacity_simulation.py`](../../simulations/capacity_simulation.py).
- [ ] **Upgrade to Supabase Pro (\$25/mo)** with Daily Automated Backups + PITR + zero idle pausing before full live 24/7 clinic go-live!

---

> [!TIP]
> **Explore Visually:** Return to [`README.md`](../../README.md) or launch the final architecture explorer in [`interactive-guide/index.html`](../../interactive-guide/index.html).
