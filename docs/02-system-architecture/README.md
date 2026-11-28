# 02 · Solo-Dentist System Architecture (14 Illustrated Objects · 5 Lanes)

> **Architectural style:** Clean **Single-Clinic Modular Monolith** powered by `Next.js` (Static CDN frontend) + `PostgreSQL` (`500 MB` Disk / `500 MB` RAM / Transaction Pooler) + `Scoped Realtime Broadcast` + `$0` GitHub Actions automation.

![Complete Solo-Dentist System Architecture](../../assets/diagrams/00-complete-system-master.svg)

---

## 1. The 5 Architectural Lanes (14 Hardware/Software Objects)

1. **Lane 1 — Solo Clinic Devices (`3` Objects):**
   - **Patient Mobile & Web Portal (`24/7`):** Served from static CDN (`0 KB` DB bandwidth). Picks dental treatment, requests open slots, responds to counter-offers, tracks Today ETA.
   - **Solo Dentist Chair Workstation (`Owner`):** Single unified dashboard for Approvals/Counter-Offers, `<100 ms` Chair Clinical Memory, EWMA visit timing, Daily Cap, and 🚨 Emergency Freeze/Resume.
   - **Optional Reception Desk Tablet:** 1-tap check-in (`arrived`) & waiting room display — strictly zero access to private clinical diagnoses.
2. **Lane 2 — Edge Cache & Privacy Shield (`2` Objects):**
   - **RAM Cache + `400 ms` Debounce (`TanStack Query`):** Cuts database reads & monthly bandwidth by `~70%`, uses keyset cursor paging (`LIMIT 25`), and handles Wi-Fi backoff cleanly.
   - **Auth & Privacy Shield (`JWT + InitPlan RLS`):** Enforces 3 solo-clinic roles inside PostgreSQL kernel with zero per-row overhead.
3. **Lane 3 — Smart Clinical Engines (`5` Objects):**
   - **Slot & Daily Cap API Server:** Generates open windows from solo work hours, breaks, `calendar_overrides`, EWMA durations, and enforces `max_patients_per_day` via `pg_advisory_xact_lock`.
   - **Approval & Counter-Offer Gate:** Routes `pending_approval` → `confirmed`, atomic `counter_proposed` slot swap, or `rejected`.
   - **🚨 Emergency Freeze Switch:** Blocks new bookings during clinic pause, preserves `paused_by_emergency` priority order, and runs atomic cascade rescheduling on Resume.
   - **EWMA Adaptive Duration Learner:** Updates `treatments.learned_avg_min` in `O(1)` on every finished visit (with outlier filtering).
   - **Today Live Queue Pipe:** Strictly separated from future days; drives real-time EWMA ETAs and Today-only WebSockets.
4. **Lane 4 — PostgreSQL Core & Object Vault (`2` Objects):**
   - **PostgreSQL Core (`500 MB` Disk · `500 MB` RAM · `2 ARM vCPU` · `~60` direct conns):** Hosts the 6 solo-dentist tables + `btree_gist` non-overlap padlock + Transaction Connection Pooler (`port 6543`).
   - **Object Vault (`1 GB` Hard Cap):** Stores only lightweight gzip Cold Archives (`~0.09 GB/yr`). Raw dental X-rays remain offline on the clinic's local PC.
5. **Lane 5 — Realtime Broadcast & `$0` Automation (`2` Objects):**
   - **Scoped Broadcast Tower (`200` Sockets · `2M` Msgs/mo):** Delivers `<300 ms` pings strictly to `dentist:chair`, `clinic:queue`, and `patient:{id}:status` (`3` recipients/event).
   - **Cron & `$0` Automation Worker (`500k` Compute/mo):** Nightly `02:00 AM` Keep-Last-3 pruning (`pg_cron`), reminders, PLUS **`$0` GitHub Actions** daily health ping (prevents 7-day DB sleep) & nightly GPG-encrypted `pg_dump` backup!

---

## 2. Next Reading

- 👉 [3-Role Solo Clinic Security & PostgreSQL RLS Policies](roles-and-security.md)
