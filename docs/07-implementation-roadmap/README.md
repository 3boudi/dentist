# 07 · Implementation Roadmap (Solo Dentist · 5 Clean Phases)

> **Plain-English Purpose:** Build the solo-dentist platform in the exact right engineering order — database invariants, GiST lock, EWMA learner, and Emergency Freeze **first**, UI portals **second**, and `$0` automation & load verification **before** welcoming real patients.

---

## 🗓️ 5-Phase Solo-Dentist Build Plan

| Phase | Core Deliverables | Exit Gate (Must Pass Before Moving On!) |
|---|---|---|
| **Phase 1 · Solo Schema, GiST Lock & Daily Cap** | Deploy the 6 solo tables (`dentist_settings`, `calendar_overrides`, `treatments`, `patients`, `appointments`, `consultations`), `btree_gist` exclusion lock, `request_appointment()` with `pg_advisory_xact_lock` daily cap, and 3-role InitPlan RLS policies. | 100-click race test returns `1` winner / `99` `409` rejections; daily cap never overflows; reception role gets `0` rows from `consultations`. |
| **Phase 2 · EWMA Duration Learner + Approval & Counter-Offer** | Implement `learn_treatment_duration_ewma()` trigger (with outlier guard + 5m snapping), `accept_appointment()`, `counter_propose_appointment()` (atomic slot swap), `decline_appointment()`, and `respond_to_counter_offer()`. | Finishing visits updates `learned_avg_min` in `O(1)`; counter-proposals swap slots atomically with `0` double-bookings. |
| **Phase 3 · Emergency Freeze/Resume + Today Live Queue** | Implement `trigger_emergency_freeze()`, `find_earliest_valid_slot()`, `resume_from_emergency(p_resume_at)`, Today-Only partial queue index, EWMA-powered dynamic ETA calculation, and Scoped Broadcast (`dentist:chair`, `clinic:queue`, `patient:{id}:status`). | Freezing blocks all new requests; Resume cascades paused visits in strict `original_start_time ASC` order without breaking `max_patients_per_day`; future-day browsers open `0` WebSockets. |
| **Phase 4 · Next.js Portals & Bandwidth Cache Shield** | Build **Patient 24/7 Portal** (issue catalog → open slots → counter-offer 1-tap reply → live ETA), **Solo Dentist Chair Dashboard** (`<100 ms` alerts + 5 counters + Last 3 + Approval inbox + 🚨 Emergency Switch), and optional **Reception Check-In Screen** with TanStack Query + `400 ms` debounce + keyset pagination + Wi-Fi backoff. | Static shell served from CDN (`0 KB` DB egress); tab switches hit RAM cache (`0 ms`); chair view renders in `< 100 ms`. |
| **Phase 5 · Keep-Last-3, `$0` Ops Automation & Go-Live** | Activate `02:00 AM` Keep-Last-3 `pg_cron` job (`archive_then_prune`), deploy **GitHub Actions `$0` daily keep-alive ping** (`0 6 * * *`) + **nightly GPG-encrypted `pg_dump` backup** (`0 3 * * *`), verify text-only X-ray rule, and execute a full backup restore drill. | Restore drill succeeds in `< 5 min`; Heavy `3x` load stays green across all 8 fixed server hardware ceilings (`500 MB` Disk, `500 MB` RAM, `5 GB` BW, `1 GB` Vault, `200` Sockets, `2M` RT Msgs)! |

---

## 🔗 Reference Links

- **Live Illustrated 2.5D Simulator:** [`interactive-guide/index.html`](../../interactive-guide/index.html)
- **Python Hardware & EWMA Verifier:** [`simulations/capacity_simulation.py`](../../simulations/capacity_simulation.py)
- **Complete Solo PostgreSQL DDL:** [`docs/05-patient-profile-and-clinical-memory/retention-and-database-schema.md`](../05-patient-profile-and-clinical-memory/retention-and-database-schema.md)
