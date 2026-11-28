# 05 · Instant Patient Clinical Memory & Keep-Last-3 Retention

> **Plain-English Purpose:** When a patient sits in the solo dentist's chair, the screen answers **"What allergies/issues do they have, how reliable are they, and what tooth did we treat last time?"** in under **`100 ms`** — while keeping PostgreSQL **`85%` lighter** inside the fixed **`500 MB`** disk cap!

![Instant Chair Clinical Memory & Keep-Last-3 Retention](../../assets/diagrams/04-patient-profile-retention.svg)

---

## 🪑 The `< 100 ms` Solo Dentist Chair View

Patients register **once**. Every return booking reuses their existing `patients` row automatically. The instant the dentist clicks a patient at the chair, **1 compact indexed read** displays 4 clean blocks:

1. **🚨 Top Red Medical & Allergy Banner (`patients.medical_alerts`):** Penicillin allergy, anticoagulants, diabetes, pregnancy, latex sensitivity — impossible to miss.
2. **📊 5 Permanent Lifetime Reliability Counters (`20 bytes` total per patient!):**
   - `total_appointments`
   - `attended_count`
   - `consulted_count`
   - `absent_count`
   - `cancelled_count`
   *(Updated atomically by an idempotent trigger guarded by `stats_finalized = TRUE` — these counters **never** decrease when old visits are archived!)*
3. **🦷 Hot Last 3 Completed Visits (`consultations`):** Exact date, `tooth_or_area`, `diagnosis`, `treatment_done`, and `actual_duration_min` — giving full clinical context in 2 seconds.
4. **📅 All Upcoming Bookings:** Every `pending_approval`, `counter_proposed`, `confirmed`, or `paused_by_emergency` future appointment stays untouched forever until completed!

---

## 🗜️ Why Keep-Last-3 Retention Protects Fixed `500 MB` Disk Hardware

Without retention pruning, a busy solo clinic accumulates tens of thousands of old appointment and consultation rows over 3–5 years — bloating B-tree indexes, consuming RAM cache, and crashing into the hard **`500 MB`** disk ceiling (`615 MB` by Year 3 under `Keep ALL`!).

| Retention Mode (`dentist_settings.retention_mode`) | Hot Rows per Patient | Year-3 Hot DB Size (Solo Pilot) | 10k Patients × 20 Visits Savings | Legal Safety |
|---|---|---|---|---|
| **`archive_then_prune` *(Recommended Default)*** | All future + **Last 3** completed | **`~201 MB / 500 MB` (40.2% ✅)** | **`-85%` (`340,000` rows / `~871.6 MB` saved)** | ✅ Older `#4+` visits gzip-archived in encrypted Cold Vault (`~0.02 GB/yr`) |
| `hard_delete_old` | All future + **Last 3** completed | **`~201 MB / 500 MB` (40.2% ✅)** | **`-85%` (`~871.6 MB` saved)** | ⚠️ Verify Algerian dental record retention rules before enabling! |
| `keep_all` | Every visit forever | **`~615 MB / 500 MB` (123% ❌)** | `0%` saved — **EXCEEDS 500 MB DISK!** | ✅ Full hot history (exceeds fixed disk!) |

> [!TIP]
> **Strict Cloud File Rule (`1 GB` Vault):** Store text clinical records, tooth numbers, diagnoses, and gzipped JSON archives in the cloud (`~0.02 GB/yr`), while keeping raw `2 MB` panoramic dental X-rays offline on the clinic workstation (uploading 2 MB X-rays would fill a `1 GB` vault in ~20 days!).

---

## 🔗 Full Production Schema & Retention SQL

- Copy the complete **6-table solo-dentist PostgreSQL DDL** (no `doctors` multi-doctor table!), idempotent counter trigger, EWMA learner trigger, and `02:00 AM` Keep-Last-3 `pg_cron` job in [Solo Database Schema & Retention SQL (`retention-and-database-schema.md`)](retention-and-database-schema.md)
