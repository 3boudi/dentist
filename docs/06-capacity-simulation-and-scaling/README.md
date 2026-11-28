# 06 · Fixed Server Hardware Limits Engineering Report (`$0` Budget)

> **Plain-English Purpose:** This solo dental clinic runs strictly on **fixed `$0` disposable server hardware** — no paid upgrade tiers assumed. Below is the exact engineering audit of all **8 physical hardware ceilings**, what the clinic actually consumes under a **Heavy `3x` safety margin**, the **`$0` software optimizations** that keep everything green, and the **exact hard physical saturation points**.

![Fixed Disposable Server Hardware Limits Dashboard](../../assets/diagrams/06-capacity-and-scaling.svg)

---

## 💻 Exact Fixed Server Hardware Envelope (`$0` Budget)

| # | Hardware Resource | Fixed Physical Ceiling | Safe Working Target | Operational Rule |
|---|---|---|---|---|
| **1** | **Database Disk (PostgreSQL)** | **`500 MB`** | `≤ 350 MB` *(WAL + index margin)* | Mandatory **Keep-Last-3** nightly pruning (`-85%` old rows) |
| **2** | **Database Compute & Memory** | **`500 MB RAM` · `2 Shared ARM vCPU` · `~60` direct conns** | `≤ 350 MB` working set | Use **Transaction Pooler (`port 6543`)** + Partial Indexes + RAM Cache |
| **3** | **Monthly Dynamic API Bandwidth** | **`5.0 GB / month`** (`5,120 MB`) | `≤ 3.5 GB / mo` | Serve static Next.js shell from **CDN (`0 KB` DB egress)** + TanStack Cache + `400 ms` Debounce |
| **4** | **Live WebSocket Sockets** | **`200` peak concurrent** | `≤ 140` peak | **Today-Only Sockets** (`Days 2–30` browsers open `0` WebSockets!) |
| **5** | **Realtime Broadcast Messages** | **`2,000,000 / month`** | `≤ 1,400,000 / mo` | **Scoped Broadcast** (`Dentist + Desk + 1 Patient = 3 recipients/ev`) |
| **6** | **Object File Storage Vault** | **`1.0 GB` total** | `≤ 700 MB` | **Text clinical notes + Gzip archive only** — keep `2 MB` dental X-rays offline on clinic PC! |
| **7** | **Serverless / Edge Compute** | **`500,000` calls / month** | `≤ 350,000 / mo` | Batch reminders & notifications; run scheduling locks inside SQL RPCs |
| **8** | **Auth Monthly Active Users** | **`50,000` MAU / month** | `≤ 35,000` MAU | One-time patient profile reuse on every repeat booking |

---

## 📊 Reproducible Solo-Dentist Load Audit (`python simulations/capacity_simulation.py`)

**Solo Dentist Baseline Profile:** `1` solo doctor · `1` chair · Daily Cap `25` patients/day · `120` 24/7 booking/approval/reschedule requests/day · `2` clinic screens (Chair + optional Desk) · `80` peak concurrent browsers · `10h` workday (`555` usable min) · `15 min` EWMA avg · text-only cloud records.

### Traffic Multiplier Scaling (Baseline `1x` → Uncached Storm `5x`)

| Mode | Logical Ops / Day | Logical Ops / Month | Dynamic Bandwidth / Mo | Scoped RT Msgs / Mo |
|---|---:|---:|---:|---:|
| **Baseline (`1.0x`)** | `1,114` | `33,420` | `291.7 MB` | `17,550` |
| **Normal Clinic (`1.5x`)** | `1,671` | `50,130` | `437.5 MB` | `26,325` |
| **Heavy Safety (`3.0x`)** | **`3,342`** | **`100,260`** | **`0.85 GiB` (`17.1%`)** | **`52,650` (`2.6%`)** |
| **Cache OFF Storm (`5.0x`)** | `5,570` | `167,100` | `1.42 GiB` *(high load explodes > 5 GB!)* | `87,750` |

### Heavy `3x` Utilization vs. Fixed Hardware Ceilings

| Fixed Hardware Metric | Heavy `3x` Usage | Physical Ceiling | `%` Used | Status |
|---|---:|---:|---:|---|
| **Solo Chair Cap (`25 × 15m`)** | `375m / 555m` | `100%` day | **`67.6%`** | ✅ SAFE |
| **PostgreSQL Disk (Yr 1 → Yr 3 · Keep-Last-3)** | `86 → 201 MB` | `500 MB` | **`40.2%`** | ✅ SAFE *(Keep-ALL hits `615 MB` ❌!)* |
| **DB Compute Working Set (`500 MB RAM`)** | `~212 MB` | `500 MB RAM` | **`42.4%`** | ✅ SAFE |
| **Monthly Dynamic API Bandwidth** | `0.85 GiB` | `5.0 GB` | **`17.1%`** | ✅ SAFE |
| **Today-Only WebSocket Sockets** | `27` | `200` | **`13.5%`** | ✅ SAFE |
| **Scoped Realtime Messages / Mo** | `52,650` | `2,000,000` | **`2.6%`** | ✅ SAFE |
| **Object File Storage Vault (Yr 1)** | `0.02 GB` | `1.0 GB` | **`2.0%`** | ✅ SAFE *(Raw 2 MB X-rays fill 1 GB in ~20d ❌!)* |
| **Serverless Compute Calls / Mo** | `8,760` | `500,000` | **`1.8%`** | ✅ SAFE |
| **Monthly Active Auth Users (MAU)** | `≤ 3,602` | `50,000` | **`7.2%`** | ✅ SAFE |

---

## 🛠️ Solving Fixed `$0` Operational Gaps Without Spending `$1`

| Fixed Hardware Limitation | Pure `$0` Engineering Solution |
|---|---|
| **Database auto-pauses after `7` idle days** | Free **GitHub Actions Daily Keep-Alive Cron (`0 6 * * *`)** executes a `SELECT 1` health check every morning — `0` idle pauses forever! |
| **No built-in automated daily backups** | Free **GitHub Actions Nightly Backup Cron (`0 3 * * *`)** runs `pg_dump -Fc \| gpg -c` and uploads an encrypted snapshot off-server with 30-day retention! |
| **`1 GB` File Storage + `5 GB` Egress tight for imaging** | Store strictly **text notes, tooth charts & compressed JSON archives** in the cloud; keep panoramic X-rays on the local clinic workstation! |

---

## 🧱 Honest Hard Physical Saturation Points

Even with every `$0` software optimization turned ON, these are the exact physical limits of this fixed server:

1. **PostgreSQL Disk (`500 MB`):** Hard ceiling reached around `~400+` daily bookings with `Keep-ALL`, or after ~6–7 years of heavy accumulation if external archiving isn't run. Defense: run `Keep-Last-3`, prune audit logs, and run quarterly `VACUUM`!
2. **Dynamic API Bandwidth (`5.0 GB / mo`):** Saturated if dynamic JSON traffic exceeds `~170 MB/day` sustained (~`700+` booking requests/day at Heavy `3x` even with Cache ON, or `> 350` requests/day with Cache OFF). Defense: trim `SELECT` columns, raise TanStack `staleTime`, cache public treatment catalog at CDN edge.
3. **Live WebSockets (`200` concurrent):** Saturated if more than `198` patients are actively viewing Today's Live Queue at the exact same second. Defense: `Today-Only Sockets` + automatic 60-second cached polling fallback for patients whose ETA is `> 60 min` away.
4. **Solo Chair Time:** Physically bounded by `(Work Hours − 45m break) ÷ EWMA Learned Avg Duration`. Defense: enforce `max_patients_per_day`!

---

## 🔗 Deep Dive

- Inspect exact hardware telemetry SQL queries (`pg_database_size`, connection pressure, k6 race test) in [Monitoring & Load Testing (`monitoring-and-load-testing.md`)](monitoring-and-load-testing.md)
- Reproduce every number locally: `python simulations/capacity_simulation.py`
