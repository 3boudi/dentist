# 🦷 Solo Dentist Smart Clinic Management System

> **A complete, illustrated system-design architecture for ONE solo dentist clinic — combining Self-Learning Adaptive Treatment Durations (EWMA), Doctor Approval & Atomic Counter-Proposals, Daily Patient Caps, 1-Click 🚨 Emergency Freeze & Priority Auto-Rescheduling, Instant Chair Clinical Memory, and strictly Fixed `$0` Disposable Server Hardware Limits.**

[![Architecture](https://img.shields.io/badge/Architecture-1%20Solo%20Dentist%20Clinic-6a4c9c?style=flat-square)](#complete-illustrated-system-architecture)
[![Database](https://img.shields.io/badge/Database-PostgreSQL%20500MB%20%2B%20GiST-3b8f4d?style=flat-square)](docs/05-patient-profile-and-clinical-memory/retention-and-database-schema.md)
[![Hardware](https://img.shields.io/badge/Server%20Budget-Fixed%20%240%20Hardware%20Limits-2f6ea8?style=flat-square)](docs/06-capacity-simulation-and-scaling/README.md)
[![Interactive Blueprint](https://img.shields.io/badge/Interactive%20Simulator-14%20Illustrated%202.5D%20Objects-e8a33a?style=flat-square)](interactive-guide/index.html)
[![Repository](https://img.shields.io/badge/GitHub-3boudi%2Fdentist-1d1b18?style=flat-square)](https://github.com/3boudi/dentist)

---

## 🎯 What This Solo-Dentist System Solves

Built strictly for **one solo dentist (1 chair · 1 calendar · 1 clinic)** operating inside a **fixed disposable server hardware envelope** (`500 MB` DB Disk · `500 MB` RAM / `2 Shared ARM vCPU` · `5 GB/mo` Bandwidth · `1 GB` File Storage · `200` Live Sockets · `2M` Realtime Msgs · `500k` Compute):

| # | Real Solo-Clinic Need | How This Architecture Solves It |
|---|---|---|
| **1** | **Self-Learning Treatment Durations (`EWMA`)** | The clinic lists every dental issue/treatment it performs with an initial seed estimate. Patients pick their dental issue before booking. Every completed visit (`completed_at - started_at`) updates this exact dentist's real average in **`O(1)`** (`0.80·old + 0.20·actual`, outlier-guarded) — automatically calibrating future slots and live queue ETAs! |
| **2** | **Doctor Approval & Atomic Counter-Offer** | Patients browse open slots and submit a request (`pending_approval`, temporarily locked by `btree_gist`). The dentist chooses **Accept (`confirmed`)**, **Propose Another Free Slot (`counter_proposed` — atomic 1-transaction slot swap)**, or **Decline (`rejected`)**. |
| **3** | **Daily Patient Cap + Planned Days Off** | The dentist controls `max_patients_per_day` (global default + per-date overrides). Enforced atomically via `pg_advisory_xact_lock` so concurrent requests can never exceed the cap or collide (`0%` double-bookings). |
| **4** | **🚨 Emergency Freeze & Auto-Reschedule** | If an emergency happens, **1 tap** freezes ALL new bookings immediately (`booking_frozen = TRUE`), holds all uncompleted appointments in exact chronological priority (`paused_by_emergency`), and issues **no new times until the dentist returns**. Clicking **✅ Resume Work** atomically shifts every paused patient into the earliest valid open slots! |
| **5** | **Instant Chair Memory + `$0` Hardware Discipline** | Chair screen loads allergies, 5 permanent counters (`20 bytes`), and Last 3 visits in **`<100 ms`**. Keep-Last-3 pruning (`-85%` old rows), RAM Cache (`-70%` reads), Today-Only Sockets, Text-Only DB, and **`$0` GitHub Actions** (Daily Keep-Alive Ping + Nightly Encrypted `pg_dump`) keep the clinic fast & protected on fixed hardware! |

> [!TIP]
> **Explore the Live Illustrated 2.5D System Design Simulator!**
> Open [`interactive-guide/index.html`](interactive-guide/index.html) to interact with all **14 illustrated 2.5D hardware/software objects** (Phone+Browser, Solo Dentist Workstation, RAM Cache Chip, Security Shield, Server Rack, Approval Router, Emergency Breaker Switch, EWMA Oscilloscope, Horizontal Queue Pipe, 3D PostgreSQL Cylinder with GiST Padlock, Storage Vault, Broadcast Tower, Dual-Gear Cron Worker) — drag capacity sliders, flip **🚨 Emergency Freeze**, run **6 live clinical/hardware scenarios**, apply **1-click `$0` engineering optimizations**, switch **Light / Dark**, and toggle **English / العربية**!

---

## 🗺️ Complete Illustrated System Architecture (14 Objects · 5 Lanes)

![Complete Solo-Dentist Illustrated 2.5D System Architecture](assets/diagrams/00-complete-system-master.svg)

*(Compact high-level view: [`assets/diagrams/01-system-overview.svg`](assets/diagrams/01-system-overview.svg).)*

---

## 📂 Separated Project Documentation Map

| Chapter Folder | Plain-English Focus | Deep Dive |
|---|---|---|
| [`docs/01-vision-and-goals/`](docs/01-vision-and-goals/README.md) | Solo-dentist clinical pain points, 5 core capabilities (EWMA, Approval/Swap, Daily Cap, Emergency Freeze, Chair Memory), and end-to-end daily stories. | [User Journeys](docs/01-vision-and-goals/user-journeys.md) |
| [`docs/02-system-architecture/`](docs/02-system-architecture/README.md) | 14-object solo-dentist blueprint, `$0` GitHub Actions anti-sleep ping & encrypted backup automation, and 3-role RLS privacy (`dentist`, optional `receptionist`, `patient`). | [Roles & Privacy](docs/02-system-architecture/roles-and-security.md) |
| [`docs/03-appointment-scheduling-engine/`](docs/03-appointment-scheduling-engine/README.md) | Self-Learning EWMA Duration SQL, Doctor Approval & Atomic Counter-Proposal RPCs, Daily Cap Lock, and 🚨 Emergency Freeze / Priority Resume Auto-Shift Engine. | [Conflict & Cap Proof](docs/03-appointment-scheduling-engine/conflict-prevention.md) |
| [`docs/04-live-queue-and-realtime-sync/`](docs/04-live-queue-and-realtime-sync/README.md) | Complete 11-state lifecycle, EWMA-powered Dynamic ETA, Today-Only Sockets, Scoped Broadcast (`3` recipients/ev), RAM Cache (`-70%` reads), and Transaction Pooler. | [Cache & Pooler Shield](docs/04-live-queue-and-realtime-sync/performance-and-caching.md) |
| [`docs/05-patient-profile-and-clinical-memory/`](docs/05-patient-profile-and-clinical-memory/README.md) | `<100 ms` Dentist Chair View, clean 6-table solo-dentist PostgreSQL schema (no multi-doctor table), 5 permanent counters, and nightly Keep-Last-3 pruning. | [6-Table Schema & SQL](docs/05-patient-profile-and-clinical-memory/retention-and-database-schema.md) |
| [`docs/06-capacity-simulation-and-scaling/`](docs/06-capacity-simulation-and-scaling/README.md) | **Pure Fixed Disposable Server Hardware Limits Report** (`500 MB` Disk, `500 MB` RAM, `5 GB` BW, `1 GB` Vault, `200` Sockets, `2M` Msgs, `500k` Compute), saturation points, and `$0` GitHub Actions workflows. | [Telemetry & Load Tests](docs/06-capacity-simulation-and-scaling/monitoring-and-load-testing.md) |
| [`docs/07-implementation-roadmap/`](docs/07-implementation-roadmap/README.md) | 5-phase build order from PostgreSQL constraints & RPCs through Next.js portals and `$0` backup automation. | [5-Phase Build Plan](docs/07-implementation-roadmap/README.md) |

---

## 📊 Fixed Server Hardware Limits at a Glance (Heavy `3.0x` Safety Margin)

Modeled for **1 Solo Dentist (`25` pts/day Daily Cap · `120` 24/7 booking requests/day · `10h` day − `45m` break · `15m` EWMA avg · `80` online browsers with Today-Only Sockets · Text-Only DB)** via [`simulations/capacity_simulation.py`](simulations/capacity_simulation.py):

| Fixed Hardware Resource | Physical Cap | Solo Clinic Usage (`Heavy 3.0x`) | % Used | Engineering Protection |
|---|---:|---:|---:|---|
| **Database Disk (`PostgreSQL`)** | `500 MB` | `86 MB` (Yr 1) → `201 MB` (Yr 3) | **`40.2%`** | Keep-Last-3 (`-85%` old rows; `~871.6 MB` saved @ 10k pts) |
| **DB Compute (`RAM / vCPU`)** | `500 MB` / `2 ARM` | `~212 MB` working set | **`42.4%`** | Transaction Pooler (`~60` direct conns) + Partial Index |
| **Network Bandwidth / Month** | `5.0 GB` | `0.85 GiB` (`875 MB`) | **`17.1%`** | Static CDN (`0 KB`) + TanStack RAM Cache + `400 ms` Debounce |
| **Live WebSocket Sockets** | `200` | `27` peak *(Today-Only)* | **`13.5%`** | Days 2–30 browsers stay at `0` live sockets |
| **Realtime Broadcast / Month** | `2,000,000` | `52,650` msgs | **`2.6%`** | Scoped Channels (`Dentist + Desk + 1 Pt = 3` recipients/ev) |
| **Object File Storage Vault** | `1.0 GB` | `~0.02 GB` *(Text + Gzip Archive)* | **`2.0%`** | Strict Text-Only DB (raw `2 MB` X-rays stay local on clinic PC) |
| **Serverless Compute / Month** | `500,000` | `8,760` invocations | **`1.8%`** | Core logic runs inside PostgreSQL RPCs (`<5 ms`) |
| **Auth Monthly Active Users** | `50,000` | `≤ 3,602` MAU | **`7.2%`** | One-time patient profile reused on all visits |

---

## 🚀 Quick Start

```bash
# 1. Launch the Illustrated 2.5D Interactive System Design Simulator
python -m http.server 8080
# Open http://localhost:8080/interactive-guide/

# 2. Run the Fixed-Hardware & EWMA Python Simulator
python simulations/capacity_simulation.py
```

- **GitHub Repository:** [`https://github.com/3boudi/dentist.git`](https://github.com/3boudi/dentist.git)
- **Visual Design Inspiration:** [`designedtoscale.app`](https://designedtoscale.app/)
