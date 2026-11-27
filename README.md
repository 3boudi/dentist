# 🦷 Dentist Clinic Smart Management System

> **A dedicated, high-performance appointment scheduling, live waiting queue, and instant patient clinical memory system built for one dental clinic — explained simply so any doctor, staff member, or developer can understand the entire system in minutes.**

[![Architecture](https://img.shields.io/badge/Architecture-Single--Clinic%20Dedicated-6a4c9c?style=flat-square)](#system-overview)
[![Database](https://img.shields.io/badge/Database-PostgreSQL%20%2B%20Supabase-3b8f4d?style=flat-square)](docs/05-patient-profile-and-clinical-memory/retention-and-database-schema.md)
[![Conflict Guarantee](https://img.shields.io/badge/Double--Bookings-0%25%20Guaranteed-2f6ea8?style=flat-square)](docs/03-appointment-scheduling-engine/conflict-prevention.md)
[![Visual Guide](https://img.shields.io/badge/Interactive%20Guide-Designed--to--Scale%20Style-e8a33a?style=flat-square)](interactive-guide/index.html)
[![Repository](https://img.shields.io/badge/GitHub-3boudi%2Fdentist-1d1b18?style=flat-square)](https://github.com/3boudi/dentist)

---

## 🎯 In One Minute: What Problems Does This System Solve?

Traditional dental clinics lose hours every day to two core operational problems. This platform replaces manual paper/phone chaos with a **single synchronized digital engine** built specifically for your clinic:

| # | The Real Clinic Problem | What Happens Today (Chaos) | How This System Solves It (The Goal) |
|---|---|---|---|
| **1** | **Random, Conflicting Appointments** | Bookings are picked manually, two patients get the same time, long treatments (root canals) derail the day, and the waiting room overflows for hours. | **Automated Scheduling + Live Queue Engine:** Slots are generated strictly from the dentist's working hours, breaks, and treatment durations (`10 / 15 / 30 / 45 min`). PostgreSQL **physically blocks overlaps** even if 100 patients click `10:00 AM` at the exact same millisecond. Live ETAs update automatically and alert patients before their turn. |
| **2** | **Missing Patient Clinical Memory** | When a patient sits in the chair, the dentist wastes time asking *"What allergies do you have? What tooth did we treat last time?"* and patients repeat personal info on every booking. | **Instant Chair Profile + Last-3-Visits Memory:** Patients register once. The second they sit in the chair, the dentist sees **medical alerts**, **lifetime reliability stats** (attended, consulted, absent, cancelled), and their **last 3 completed visits & treatments** in under `100 ms` — while keeping the database ~85% lighter over time. |

> [!TIP]
> **Want to change capacity sliders, trigger live scenarios, and see exact system limits & what to change — all inside ONE interactive diagram?**
> Open [`interactive-guide/index.html`](interactive-guide/index.html) locally (or via GitHub Pages) to explore **all 20 system units in one zoomable diagram** with live capacity controls (`Patients/Day`, `Bookings/Day`, `Online Users`, `Cache ON/OFF`, `Scoped vs Global Realtime`, `Keep-Last-3`, `X-Rays`, `Free vs Pro`), **6 live clinic scenarios**, **1-click bottleneck fixes**, Light/Dark themes, and **English / العربية**!

---

## 🗺️ One Complete Master System Blueprint (All 20 Units · 5 Zones)

![Complete Single-Clinic Master System Architecture](assets/diagrams/00-complete-system-master.svg)

*(Prefer a compact high-level summary? See [`assets/diagrams/01-system-overview.svg`](assets/diagrams/01-system-overview.svg).)*

The platform is built around **three strictly separated core engines** running on a clean, fast **Single-Clinic Architecture** (`Next.js` + `Supabase / PostgreSQL` + `Realtime Broadcast`):

1. **Appointment Scheduling Engine (Future Bookings · 24/7):** Manages work hours, breaks, and variable dental durations up to 1–4 weeks ahead with database-enforced zero-conflict locking.
2. **Live Queue Management Engine (Today's Waiting Room):** Strictly separated from future bookings — tracks checked-in patients in real time, recalculates ETAs from *actual* chair duration, and eliminates waiting-room crowding.
3. **Patient Profile & Clinical Memory Engine (Dentist Chair View):** Links one-time patient profiles, medical alerts, lifetime attendance counters, and bounded **Last 3 Visits** hot history for instant chairside recall.

---

## 📂 Separated Project Documentation Map

Every part of the system lives in its own focused folder so anyone can jump straight to the topic they care about:

| Chapter Folder | Plain-English Focus | Key Deep Dive |
|---|---|---|
| [`docs/01-vision-and-goals/`](docs/01-vision-and-goals/README.md) | The 6 clinic pain points, 5 solution pillars, Before vs. After outcomes, and real daily clinic stories (3:00 AM booking → chair visit). | [User Journeys](docs/01-vision-and-goals/user-journeys.md) |
| [`docs/02-system-architecture/`](docs/02-system-architecture/README.md) | Full single-clinic blueprint, 3 core engines, tech stack, and Role-Based Access Control (PostgreSQL RLS for Patient, Receptionist, Dentist, Manager). | [Roles & Medical Privacy](docs/02-system-architecture/roles-and-security.md) |
| [`docs/03-appointment-scheduling-engine/`](docs/03-appointment-scheduling-engine/README.md) | Automated work-hour slot generation, variable dental procedure durations, and the 100-user race condition proof (`btree_gist`). | [Conflict Prevention Proof](docs/03-appointment-scheduling-engine/conflict-prevention.md) |
| [`docs/04-live-queue-and-realtime-sync/`](docs/04-live-queue-and-realtime-sync/README.md) | Separating Future Bookings vs. Live Queue, dynamic ETA recalculation, and taming `5x` human-click traffic with caching & Broadcast. | [Performance & Caching Shield](docs/04-live-queue-and-realtime-sync/performance-and-caching.md) |
| [`docs/05-patient-profile-and-clinical-memory/`](docs/05-patient-profile-and-clinical-memory/README.md) | Instant Dentist Chair View (*"What do they have? What did we do last time?"*), clean 6-table PostgreSQL schema, atomic counters, and Keep-Last-3 retention. | [Schema & Retention SQL](docs/05-patient-profile-and-clinical-memory/retention-and-database-schema.md) |
| [`docs/06-capacity-simulation-and-scaling/`](docs/06-capacity-simulation-and-scaling/README.md) | Daily/Monthly/Yearly capacity math (Normal `1.5x` vs Heavy `3x`), Supabase Free vs. Pro (\$25/mo), 3-year maintenance, and k6 load testing. | [Monitoring & Load Testing](docs/06-capacity-simulation-and-scaling/monitoring-and-load-testing.md) |
| [`docs/07-implementation-roadmap/`](docs/07-implementation-roadmap/README.md) | Step-by-step build order: Database & Atomic Scheduling Engine first → Auth/RLS → Live Queue → UI Portals → Production Launch. | [5-Phase Build Plan](docs/07-implementation-roadmap/README.md) |

---

## 📊 Key System Numbers at a Glance (This Clinic)

Modeled for a busy single dental clinic (**10-hour consultation day, 50 treated patients/day, 200 bookings/day 24/7, 5 clinic staff screens open 24h, 100 concurrent patients online, text-only records**):

| Metric | Baseline (`1x`) | Normal (`1.5x`) | Heavy (`3x`) | Supabase Free Quota | Status |
|---|---:|---:|---:|---:|---|
| **Backend Actions / Month** | `50,400` | `75,600` | `151,200` | Usage-based | Optimized via Cache |
| **Bandwidth (Egress) / Month** | `492.6 MB` | `738.9 MB` | `1.44 GiB` | `5.0 GB` | ✅ `28.9%` used |
| **Realtime Messages / Month** | `45,000` | `67,500` | `135,000` | `2,000,000` | ✅ `6.8%` used |
| **Concurrent Realtime Connections** | `105` | `105` | `105` | `200` | ✅ `52.5%` used |
| **Monthly Active Users (MAU)** | `≤ 6,005` | `≤ 6,005` | `≤ 6,005` | `50,000` | ✅ `12.0%` used |
| **Old Visit Rows Saved (Keep Last 3)** | `85%` | `85%` | `85%` | `500 MB DB` | ✅ `~871 MB` saved at 10k pts |

> [!WARNING]
> **Pilot vs. Production Rule:** Supabase Free easily handles development and testing for your clinic, **but Free projects pause after 7 days of inactivity and include no automatic backups**. Upgrade to **Supabase Pro (\$25/mo)** *before* the clinic relies on the system 24/7.

---

## 🚀 Quick Start: Explore the Visual Guide & Run Simulations

### 1. Launch the Interactive Final Architecture Explorer
No build step or Node packages needed — serve the repo locally and open in your browser:

```bash
python -m http.server 8080
# Open http://localhost:8080/interactive-guide/
```

Or publish directly with **GitHub Pages** (`Settings → Pages → Deploy from branch: main / root`), then visit:
`https://3boudi.github.io/dentist/interactive-guide/`

### 2. Run the Reproducible Python Capacity Simulation
Verify every capacity, bandwidth, Realtime, and Keep-Last-3 storage metric in this repository:

```bash
python simulations/capacity_simulation.py
```

---

## 📁 Repository Layout

```text
dentist/
├── README.md                                  # You are here — master visual hub
├── assets/diagrams/                           # 7 custom Designed-to-Scale SVG diagrams (incl. 00-complete-system-master.svg)
├── docs/                                      # 7 modular, separated documentation chapters
├── interactive-guide/                         # Unified 1-canvas live architecture & capacity limit simulator (EN/AR, Light/Dark)
└── simulations/capacity_simulation.py         # Reproducible Python capacity & retention calculator
```

---

## 🔗 Repository & Credits

- **GitHub Repository:** [`https://github.com/3boudi/dentist.git`](https://github.com/3boudi/dentist.git)
- **Visual Design Inspiration:** [`designedtoscale.app`](https://designedtoscale.app/) (warm archival paper workbench, crisp tactile diagrams, and plain-human system explanations).
