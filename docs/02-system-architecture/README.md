# Chapter 02 — System Architecture Overview (Single Clinic)

> **In One Minute:** Because this platform is dedicated to **one dental clinic**, we skip unnecessary multi-tenant and microservice complexity completely. We build a **fast, clean Modular Monolith** powered by **PostgreSQL + Supabase + Next.js**, organized into **three strictly separated core engines**.

---

## 1. Visual Architecture Blueprint

![Master System Architecture](../../assets/diagrams/01-system-overview.svg)

---

## 2. The Three Core Engines

Instead of tangling booking logic, waiting-room updates, and clinical records together, the system cleanly separates responsibilities into **3 dedicated engines**:

| Engine | Primary Job | Core Guarantee |
|---|---|---|
| **1. Scheduling Engine** | Manages doctor working hours, breaks, variable dental durations (`10/15/30/45m`), and future bookings (1–4 weeks ahead). | **Zero double-bookings** via PostgreSQL `Transaction + EXCLUDE USING gist`. |
| **2. Live Queue Engine** | Manages *only* patients arriving today (`booked → arrived → waiting → in_chair → completed`). | **Live dynamic ETAs** recalculated from real consultation end times. |
| **3. Patient Memory & Sync Engine** | Delivers instant `< 100 ms` Dentist Chair profiles (allergies + counters + Last 3 visits) and surgical real-time screen updates. | **Instant recall** + **0 polling** via TanStack Query Cache & scoped Realtime Broadcast. |

> [!IMPORTANT]
> **The 4 Non-Negotiable Architecture Rules:**
> 1. **Independent doctor calendar(s):** Even if your clinic starts with 1 dentist and later hires a 2nd or 3rd dentist/chair, each doctor has their own calendar (`doctor_id`).
> 2. **Every booking is atomic in the database:** Never trust frontend availability checks alone.
> 3. **Future appointments ≠ Live Queue:** Someone booked for next Tuesday does not belong in today's waiting-room stream.
> 4. **Estimated wait time is always dynamic:** Never calculate wait times once at 8:00 AM and freeze them.

---

## 3. Recommended Tech Stack (Simple, Fast, Proven)

| Layer | Technology | Why It Fits This Dental Clinic |
|---|---|---|
| **Frontend (Web & Dashboards)** | **Next.js (React + TypeScript)** | One codebase for 24/7 Patient Booking Portal, Receptionist Desk, Dentist Chair View, and Clinic Manager panel. |
| **Client State & Caching** | **TanStack Query (React Query)** | Eliminates redundant reads when staff jump between tabs — turning `5x` human-click noise into `~1.2x` calm traffic. |
| **Database** | **PostgreSQL (via Supabase)** | Rock-solid ACID transactions, `btree_gist` time-range exclusion locks, Role-Based Row Level Security (`RLS`), and `pg_cron`. |
| **Authentication** | **Supabase Auth (Role JWT)** | Clean 4-role sessions (`patient`, `receptionist`, `dentist`, `clinic_manager`). |
| **Real-Time Updates** | **Supabase Realtime (Broadcast)** | Lightweight scoped channels (`clinic:queue`, `doctor:{id}:room`, `patient:{id}:status`) — zero polling. |
| **Background Jobs** | **Supabase Edge Functions + `pg_cron`** | Automated 24h reminders, smart "leave home now" alerts, and nightly Keep-Last-3 retention pruning. |

---

## 4. End-to-End Request & Sync Data Flow

```mermaid
flowchart TB
    UI["Patient Portal + Receptionist Desk + Dentist Chair"]
    CACHE["Client Cache (TanStack Query) + 400ms Debounce"]
    RT["Scoped Realtime Broadcast (Tiny Event Signal)"]
    API["Next.js Server Actions / Supabase API + Role JWT"]
    PG[("PostgreSQL (Role RLS + btree_gist Lock)")]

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
> When a consultation ends, Realtime does **not** send private medical records over WebSockets. It pushes a tiny signal (`{ event: "queue.updated" }`) to the 5 clinic screens + 1 affected patient, and each screen refreshes only its exact cached slice.

---

> [!TIP]
> **Read Next:** See how PostgreSQL RLS protects patient medical privacy across all 4 clinic roles in [`roles-and-security.md`](roles-and-security.md), or jump straight into [`Chapter 03 — Appointment Scheduling Engine`](../03-appointment-scheduling-engine/README.md).
