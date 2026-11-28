# Fixed-Hardware Monitoring & Race/Load Testing Guide

> **Plain-English Purpose:** How the solo dentist (or developer) monitors all 8 fixed hardware limits with simple SQL queries, tests the 100-click GiST + Daily Cap race condition before launch, and verifies `$0` backup restoration.

---

## 1. Live Fixed-Hardware Health SQL Query (Run Weekly in 1 Second)

```sql
SELECT
  ROUND(pg_database_size(current_database()) / (1024.0 * 1024.0), 1) AS db_mb_used,
  500.0 AS db_mb_limit,
  ROUND((pg_database_size(current_database()) / (1024.0 * 1024.0)) / 500.0 * 100, 1) AS db_disk_pct,
  (SELECT count(*) FROM pg_stat_activity WHERE datname = current_database()) AS active_db_conns,
  (SELECT count(*) FROM public.appointments WHERE status = 'pending_approval') AS pending_approvals,
  (SELECT count(*) FROM public.appointments WHERE status = 'paused_by_emergency') AS paused_emergency_count,
  (SELECT clinic_status FROM public.dentist_settings WHERE id = 1) AS clinic_status;
```

### Alert Thresholds for Fixed `$0` Hardware

| Resource | Green (`< 70%`) | Amber Action (`70% – 89%`) | Red Hard Defense (`≥ 90%`) |
|---|---|---|---|
| **PostgreSQL Disk (`500 MB`)** | `< 350 MB` | Verify nightly Keep-Last-3 `pg_cron` ran; run `VACUUM ANALYZE` | Archive completed rows `#4+` off-server + prune stale logs immediately |
| **DB Compute RAM (`500 MB`)** | `< 350 MB` | Inspect `pg_stat_statements` for slow sequential scans; add missing index | Ensure all queries route through Transaction Pooler (`port 6543`) + verify Cache ON |
| **Bandwidth (`5 GB / mo`)** | `< 3.5 GB` | Audit largest API endpoints; trim unused `SELECT *` columns | Increase TanStack `staleTime` to `5 min` & edge-cache public slots |
| **Live Sockets (`200`)** | `< 140` | Verify `Days 2–30` browsers are NOT subscribing to Realtime | Fall back to `60s` cached polling for patients with ETA `> 60 min` |
| **Object Storage (`1 GB`)** | `< 700 MB` | Verify zero raw dental X-rays were uploaded | Enforce strict text-only uploads & move older gzip archives to external GitHub/local vault |

---

## 2. Pre-Launch Concurrency & Resilience Verification Checklist

Before real patients book online, run these **4 automated k6 / SQL tests**:

1. **100-Click Double-Booking & Daily-Cap Race Test:** Fire `100` concurrent `request_appointment()` calls for the exact same `10:00 AM` slot (and `100` calls targeting different slots when `24 / 25` daily cap is filled).
   - **Pass Criteria:** Strictly `1` succeeds (`201 · pending_approval`), `99` return clean `409 SLOT_CONFLICT` or `DAILY_CAP_REACHED`, and `COUNT(*)` never exceeds `max_patients_per_day`.
2. **Atomic Counter-Proposal Collision Test:** Two requests attempt to claim `10:30 AM` simultaneously (1 patient booking + 1 dentist `counter_propose_appointment`).
   - **Pass Criteria:** Strictly `1` locks `10:30 AM`; zero orphaned holds on the dentist's old slot.
3. **EWMA Duration & Outlier Guard Test:** Complete 12 test Root Canal visits (`38m`, `36m`, plus a `180m` forgotten-click outlier).
   - **Pass Criteria:** `180m` outlier is ignored (`> 2.5× avg`), `learned_avg_min` converges cleanly via `0.80·old + 0.20·actual`, and `active_duration_min` snaps up to `35 min`.
4. **Emergency Freeze → Priority Resume Roundtrip Test:** Book 12 visits across Today + Tomorrow (`max_patients_per_day = 8`), call `trigger_emergency_freeze()`, verify new booking fails with `CLINIC_FROZEN`, then call `resume_from_emergency(tomorrow_09_00)`.
   - **Pass Criteria:** All 12 visits shift in exact `original_start_time ASC` order, Day 1 stops strictly at `8` visits (Daily Cap respected!), visits `9–12` cascade cleanly onto Day 2, and `booking_frozen` resets to `FALSE`.
5. **Quarterly `$0` Backup Restore Drill:** Download the latest GitHub Actions `clinic-YYYY-MM-DD.dump.gpg` artifact, decrypt with GPG, and run `pg_restore` into a disposable local PostgreSQL container to prove 100% recoverability!
