# Chapter 06 — Capacity Simulation, Costs & Multi-Year Scaling

> **In One Minute:** Can **Supabase Free** run a real dental clinic serving `50` patients/day, accepting `200` bookings/day 24/7, with `5` staff dashboards open 24 hours and `100` concurrent online patients? **Yes for development and pilot testing** — even under Heavy (`3x`) usage — **but upgrade to Supabase Pro (\$25/mo) before live commercial reliance** for zero idle pausing and daily automated backups.

---

## 1. Visual Capacity Dashboard & Scaling Ladder

![Capacity Simulation and Scaling Roadmap](../../assets/diagrams/06-capacity-and-scaling.svg)

---

## 2. Modeled Clinic Workload (Verified via Python)

Every figure below is reproducible anytime by running [`simulations/capacity_simulation.py`](../../simulations/capacity_simulation.py):

- **Treated Patients:** `50 / day` (`1,500 / month`, `18,250 / year`) across `10` consultation hours.
- **24/7 Bookings (future 1–4 weeks):** `200 / day` (`6,000 / month`, `73,000 / year`).
- **Clinic Staff:** `5` dashboards open up to `24 hours/day` (idle WebSocket — zero polling!).
- **Peak Concurrent Patients:** `100` online simultaneously (`105` total Realtime connections).
- **Files / Attachments:** Text-only clinical records (no heavy X-ray images initially).

---

## 3. Daily Breakdown of Baseline Logical Operations (`1x`)

| Side | Daily Actions | Daily Operations | Daily Dynamic Egress |
|---|---|---:|---:|
| **Patients (24/7 Portal)** | 200 page loads, 200 logins, 200 slot searches, 200 bookings, 200 confirmations, 400 re-checks, 20 cancels | `1,420 / day` | `11.0 MB / day` (`330.9 MB / mo`) |
| **Clinic Staff (5 Screens)** | 5 logins, 5 dashboard opens, 50 schedule views, 50 searches, 50 status updates, 50 visit saves, 50 queue views | `260 / day` | `5.4 MB / day` (`161.6 MB / mo`) |
| **Combined Baseline (`1x`)** | All logical backend operations (excluding static CDN JS/CSS) | **`1,680 / day`** | **`16.4 MB / day` (`492.5 MB / mo`)** |

---

## 4. Normal (`1.5x`) vs. Heavy (`3x`) Load Across Day / Month / Year

Real humans click, search, and revisit screens unpredictably — so we model both **Normal (`1.5x`)** and **Heavy (`3x`)** interaction multipliers:

| Resource | Normal (`1.5x`) / Day | Normal (`1.5x`) / Month | Heavy (`3x`) / Day | Heavy (`3x`) / Month | Heavy (`3x`) / Year |
|---|---:|---:|---:|---:|---:|
| **Backend Actions** | `2,520` | `75,600` | `5,040` | `151,200` | `1,839,600` |
| **Dynamic Bandwidth (Egress)** | `24.6 MB` | `738 MB` | `49.2 MB` | **`1.48 GB`** | `17.96 GB` |
| **Realtime Messages (Scoped)** | `2,250` | `67,500` | `4,500` | **`135,000`** | `1,642,500` |
| **Peak Realtime Connections** | `105` | `105` | `105` | **`105`** | `105` |
| **Conservative DB Growth** | `0.88 MB` | `26.4 MB` | `1.32 MB` | **`39.6 MB`** | `320.5 – 481.8 MB` |

> [!NOTE]
> **Why Database Growth Is Even Lower in Real Life:**
> The conservative DB model above assumes **200 brand-new patient profiles created every single day** (never returning!). In reality, dental patients return repeatedly using their **existing profile**, AND the **Keep-Last-3 retention policy** removes ~85% of old completed appointment/consultation rows — keeping real database growth dramatically flatter!

---

## 5. Heavy (`3x`) Load vs. Supabase Free Plan Quotas

| Supabase Resource | Free Tier Quota | Heavy (`3x`) Monthly Usage | Quota Used | Engineering Verdict |
|---|---:|---:|---:|---|
| **Uncached Egress** | `5.0 GB / mo` | `1.48 GB / mo` | `29.5%` | ✅ Comfortable headroom |
| **Realtime Messages** | `2,000,000 / mo` | `135,000 / mo` | `6.8%` | ✅ Scoped channels pay off hugely |
| **Realtime Peak Connections** | `200 concurrent` | `105 concurrent` | `52.5%` | ✅ 95 connections headroom |
| **Monthly Active Users (MAU)** | `50,000 / mo` | `≤ 6,005 / mo` | `12.0%` | ✅ Far below ceiling |
| **Database Storage** | `500 MB` | `26.4 – 39.6 MB/mo` *(worst-case)* | Monitor Year 1 | ⚠️ Monitor + Keep-Last-3 pruning |
| **24/7 Uptime & Daily Backups** | ❌ 7-day idle pause · No auto backups | Required for live clinic | — | 🚨 **Upgrade to Pro (\$25/mo) for production** |

---

## 6. What Happens After Year 1? (3-Year Scaling Plan)

```mermaid
flowchart LR
    S1["Months 1–6: Pilot (Free $0) · Measure real DB, Egress, Connections + External Backups"] --> S2["Months 6–12: Go-Live (Pro $25/mo) · 8 GB DB, 250 GB Egress, Daily Backups + PITR, Zero Auto-Pause"]
    S2 --> S3["Year 2–3: Multi-Clinic SaaS (100+ Clinics) · Date Partitioning + Portable Dedicated DB for Enterprise Clinics"]
```

1. **Months 1–6 (Build & Pilot on Free):** Validate the scheduling lock, run `k6` load tests, and monitor actual resource consumption for 30 days.
2. **Pre-Launch / Commercial Clinic (Supabase Pro — \$25/mo):** Unlocks `8 GB` database, `250 GB` egress, `500` peak connections, daily automated backups + Point-in-Time Recovery (PITR), and **zero 7-day inactivity pause**.
3. **Year 2–3 & 100+ Clinics (`150,000+ appointments/month`):**
   - Partition `appointments` and `audit_logs` by month (`PARTITION BY RANGE (start_time)`).
   - Keep `medical_archive` in encrypted cold storage if legal retention applies.
   - Move ultra-large dental networks to their own PostgreSQL project by filtering `clinic_id` — zero application rewrite!

---

> [!TIP]
> **Read Next:** Learn how to build the **Super Admin Usage Monitor** and run a real **k6 / Locust load test** before going live in [`monitoring-and-load-testing.md`](monitoring-and-load-testing.md).
