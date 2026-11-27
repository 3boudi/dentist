# Chapter 06 — Single-Clinic Capacity, Costs & 3-Year Operations Plan

> **In One Minute:** Can **Supabase Free** run your dental clinic serving `50` patients/day, accepting `200` bookings/day 24/7, with `5` staff dashboards open 24 hours and `100` concurrent online patients? **Yes for development and 30-day testing** — even under Heavy (`3x`) load — **but upgrade to Supabase Pro (\$25/mo) before live daily reliance** for zero idle pausing and daily automated backups.

---

## 1. Visual Capacity Dashboard & Operations Plan

![Single-Clinic Capacity Simulation and Operations Plan](../../assets/diagrams/06-capacity-and-scaling.svg)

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
| **Patients (24/7 Portal)** | 200 page loads (CDN), 200 logins, 200 slot searches, 200 bookings, 200 confirmations, 400 re-checks, 20 cancels | `1,420 / day` | `11.0 MB / day` (`331.1 MB / mo`) |
| **Clinic Staff (5 Screens)** | 5 logins, 5 dashboard opens, 50 schedule views, 50 searches, 50 status updates, 50 visit saves, 50 queue views | `260 / day` | `5.4 MB / day` (`161.6 MB / mo`) |
| **Combined Baseline (`1x`)** | All logical backend operations (excluding static CDN JS/CSS) | **`1,680 / day`** | **`16.4 MB / day` (`492.6 MB / mo`)** |

---

## 4. Normal (`1.5x`) vs. Heavy (`3x`) Load Across Day / Month / Year

| Resource | Normal (`1.5x`) / Day | Normal (`1.5x`) / Month | Heavy (`3x`) / Day | Heavy (`3x`) / Month | Heavy (`3x`) / Year |
|---|---:|---:|---:|---:|---:|
| **Backend Actions** | `2,520` | `75,600` | `5,040` | `151,200` | `1,839,600` |
| **Dynamic Bandwidth (Egress)** | `24.6 MB` | `738.9 MB` | `49.3 MB` | **`1.44 GiB`** | `17.56 GiB` |
| **Realtime Messages (Scoped)** | `2,250` | `67,500` | `4,500` | **`135,000`** | `1,642,500` |
| **Peak Realtime Connections** | `105` | `105` | `105` | **`105`** | `105` |
| **Conservative DB Growth** | `0.88 MB` | `26.4 MB` | `1.32 MB` | **`39.6 MB`** | `320.8 – 481.2 MB` |

> [!NOTE]
> **Why Real Database Growth Is Even Smaller:**
> The conservative model above assumes **200 brand-new patient profiles created every day** (zero returning patients!). In a real dental clinic, patients return repeatedly using their **existing profile**, AND the **Keep-Last-3 retention policy** removes ~85% of old completed visit rows!

---

## 5. Heavy (`3x`) Load vs. Supabase Free Plan Quotas

| Supabase Resource | Free Tier Quota | Heavy (`3x`) Monthly Usage | Quota Used | Engineering Verdict |
|---|---:|---:|---:|---|
| **Uncached Egress** | `5.0 GB / mo` | `1.44 GiB / mo` | `28.9%` | ✅ Comfortable headroom |
| **Realtime Messages** | `2,000,000 / mo` | `135,000 / mo` | `6.8%` | ✅ Scoped channels pay off hugely |
| **Realtime Peak Connections** | `200 concurrent` | `105 concurrent` | `52.5%` | ✅ 95 connections headroom |
| **Monthly Active Users (MAU)** | `50,000 / mo` | `≤ 6,005 / mo` | `12.0%` | ✅ Far below ceiling |
| **Database Storage** | `500 MB` | `26.4 – 39.6 MB/mo` *(worst-case)* | Monitor Year 1 | ⚠️ Monitor + Keep-Last-3 pruning |
| **24/7 Uptime & Daily Backups** | ❌ 7-day idle pause · No auto backups | Required for live clinic | — | 🚨 **Upgrade to Pro (\$25/mo) for production** |

---

## 6. Single-Clinic 3-Year Operations Plan

```mermaid
flowchart LR
    S1["Stage 1 (Months 1–2): Build & Test on Free ($0) · k6 100-user race test + 30-day telemetry check"] --> S2["Stage 2 (Go-Live): Supabase Pro ($25/mo) · Zero Auto-Pause 24/7 + 8 GB DB + Daily Backups + PITR"]
    S2 --> S3["Stage 3 (Years 2–3): Long-Term Hygiene · Keep-Last-3 Pruning + Optional Cold Archive + Restore Drills"]
```

- **Months 1–2 (Build & Pilot on Free):** Validate the scheduling lock, run `k6` load tests, and verify real usage numbers.
- **Commercial Launch (Supabase Pro — \$25/mo):** Unlocks `8 GB` database, `250 GB` egress, `500` peak connections, daily automated backups + Point-in-Time Recovery (PITR), and **zero 7-day inactivity pause**.
- **Years 2–3:** With `8 GB` of Pro PostgreSQL storage and Keep-Last-3 pruning active, one single **\$25/mo** Supabase Pro project comfortably runs your dental clinic smoothly for many years!

---

> [!TIP]
> **Read Next:** Learn how to build the **Clinic Admin Usage Monitor** and run a real **k6 load test** before going live in [`monitoring-and-load-testing.md`](monitoring-and-load-testing.md).
