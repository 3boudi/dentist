# Chapter 02 — System Architecture Overview

> **In One Minute:** Do **not** over-engineer microservices on Day 1. Build a **clean, well-structured Modular Monolith** powered by **PostgreSQL + Supabase + Next.js**, strictly organized into **three core engines** that can serve 1 flagship dental clinic today and 100+ SaaS clinics tomorrow.

---

## 1. Visual Architecture Blueprint

![Master System Architecture](../../assets/diagrams/01-system-overview.svg)

---

## 2. The Three Core Engines

Instead of mixing booking rules, waiting-room screens, and database sync into one tangled mess, the architecture cleanly separates responsibilities into **3 dedicated engines**:

| Engine | Primary Job | Core Guarantee |
|---|---|---|
| **1. Scheduling Engine** | Manages each doctor's independent work calendar, breaks, service durations, and future bookings (1–4 weeks ahead). | **Zero double-bookings** via PostgreSQL `Transaction + EXCLUDE USING gist`. |
| **2. Live Queue Engine** | Manages *only* patients arriving today (`booked → arrived → waiting → in_chair → completed`). | **Live dynamic ETAs** recalculated from real consultation end times. |
| **3. Real-Time Sync Engine** | Delivers surgical change signals between Patient, Receptionist, and Dentist screens with minimal bandwidth. | **Instant UI updates** without polling, using scoped Realtime Broadcast + TanStack Query Cache. |

> [!IMPORTANT]
> **The 4 Non-Negotiable Architecture Rules:**
> 1. **Every doctor has an independent calendar** — never share one clinic-wide booking grid across multiple dentists.
> 2. **Every booking is atomic in the database** — never rely on frontend availability checks alone.
> 3. **Future appointments ≠ Live Queue** — someone booked for next Tuesday does not belong in today's waiting-room stream.
> 4. **Estimated wait time is always dynamic** — never calculate wait times once at 8:00 AM and freeze them.

---

## 3. Recommended Tech Stack (Simple, Fast, Proven)

| Layer | Technology | Why It Fits This Clinic SaaS |
|---|---|---|
| **Frontend (Web & Dashboards)** | **Next.js (React + TypeScript)** | One codebase for 24/7 Patient Booking Portal, Receptionist Queue Desk, Dentist Chair View, and Clinic Admin. |
| **Client State & Caching** | **TanStack Query (React Query)** | Eliminates redundant reads when staff jump between tabs — turning `5x` human-click noise into `~1.2x` calm traffic. |
| **Database** | **PostgreSQL (via Supabase)** | Rock-solid ACID transactions, `btree_gist` time-range exclusion locks, Row Level Security (`RLS`), and `pg_cron`. |
| **Authentication** | **Supabase Auth (JWT Claims)** | Role-based sessions (`patient`, `receptionist`, `dentist`, `clinic_admin`, `super_admin`) stamped with `clinic_id`. |
| **Real-Time Updates** | **Supabase Realtime (Broadcast)** | Lightweight scoped channels (`clinic:{id}:queue`, `patient:{id}`) instead of expensive polling or noisy global streams. |
| **Background Jobs** | **Supabase Edge Functions + `pg_cron`** | Automated appointment reminders, smart "leave home now" arrival notifications, and nightly retention pruning. |

---

## 4. End-to-End Request & Sync Data Flow

```mermaid
flowchart TB
    UI["Patient Portal + Receptionist Desk + Dentist Chair"]
    CACHE["Client Cache (TanStack Query) + 400ms Debounce"]
    RT["Scoped Realtime Broadcast (Tiny Event Signal)"]
    API["Next.js Server Actions / Supabase API + JWT Auth"]
    PG[("PostgreSQL (RLS clinic_id + btree_gist Lock)")]

    UI -->|Read Check| CACHE
    CACHE -->|Cache Miss Only| API
    UI -->|Write: Book / Check-in / Finish Visit| API
    API -->|ACID Transaction| PG
    PG -->|Commit Success| API
    API -->|Publish Tiny Delta| RT
    RT -.->|Invalidate Affected Query Key| CACHE
    CACHE -.->|Instant UI Re-render| UI
```

> [!TIP]
> **KEY IDEA — Signal, Don't Dump:**
> When a consultation ends, Realtime does **not** broadcast full medical records over WebSockets. It sends a tiny signal (`{ event: "queue.updated", doctor_id }`) to the 5 clinic staff + 1 affected patient, and each client refreshes only its exact cached slice.

---

## 5. Why Start with a Modular Monolith (Not Microservices)?

- **Volume reality:** Even **100 dental clinics** at 50 patients/day = `150,000 appointments/month` (~5,000/day, or **< 1 booking per second**). Properly indexed PostgreSQL handles this effortlessly on a single instance.
- **Zero distributed-transaction bugs:** Keeping Scheduling, Queue, and Patient Profile inside one PostgreSQL database means saving a consultation + incrementing lifetime counters + updating queue state happens in **one atomic SQL transaction**.
- **Faster shipping & easier debugging:** One schema, one migration pipeline, zero microservice network latency.

---

> [!TIP]
> **Read Next:** See how one database cleanly isolates 100+ separate dental clinics in [`multi-tenant-saas.md`](multi-tenant-saas.md), or dive straight into [`Chapter 03 — Appointment Scheduling Engine`](../03-appointment-scheduling-engine/README.md).
