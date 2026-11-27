# Super Admin Usage Monitoring, Load Testing & Backup Strategy

> **In One Minute:** Simulations guide design, **measurements guarantee reliability**. Before any live clinic depends on the system, build a lightweight **Super Admin Telemetry Dashboard**, verify concurrency with a **k6 load test** (`100` simultaneous patients + `5` staff), and automate encrypted backups.

---

## 1. Super Admin Usage Monitor (Know Before Limits Hit)

Inside the SaaS Super Admin panel (strictly separated from private patient clinical notes), display **6 live health metrics per clinic and globally**:

| Metric Tracked Daily / Monthly | Warning Threshold (Free Pilot) | Warning Threshold (Pro Plan) | Action Triggered |
|---|---|---|---|
| **PostgreSQL Database Size (`pg_database_size`)** | `> 350 MB` (`70%`) | `> 6.0 GB` (`75%`) | Inspect audit logs, verify Keep-Last-3 cron, or expand disk. |
| **Monthly Egress Bandwidth** | `> 3.5 GB` (`70%`) | `> 180 GB` (`72%`) | Check query payload sizes & client TanStack Query cache hit rate. |
| **Peak Concurrent Realtime Connections** | `> 150` (`75%`) | `> 380` (`76%`) | Verify idle patient pages unsubscribe properly when backgrounded. |
| **Realtime Broadcast Messages / Month** | `> 1.2M` (`60%`) | `> 3.5M` (`70%`) | Audit channel scoping (`clinic:{id}:queue` vs accidental global rooms). |
| **Daily Bookings / Cancellations / Absences** | Anomaly spike | Anomaly spike | Detect bot abuse or broken UI retry loops early. |
| **Last Successful Backup Timestamp** | `> 24 hours old` | `> 24 hours old` | Immediate operator alert! |

---

## 2. Pre-Launch k6 Load & Concurrency Test Plan

Before onboarding your first real dental clinic, run two targeted load tests using **[k6](https://k6.io/)** (or **Locust**):

### Test A — The "100 Patients Click 10:00 AM" Atomic Lock Proof
- **Setup:** Fire `100` concurrent Virtual Users (`vus: 100, iterations: 100`) all invoking `POST /api/appointments` for the exact same `doctor_id` and `start_time = '2026-12-01T10:00:00+01:00'`.
- **Pass Criteria:**
  - Exactly **`1`** response = `201 Created`
  - Exactly **`99`** responses = `409 Conflict (SLOT_ALREADY_TAKEN)`
  - Zero `500` server errors
  - Database row count for that slot = **`1`**

### Test B — Realistic Busy Clinic Load (100 Online Patients + 5 Staff)
- **Setup:** Simulate `100` online patients checking slots/status + `5` staff searching patients, checking people in, and completing consultations for 15 minutes.
- **Pass Criteria:**
  - `p95` API latency `< 250 ms`
  - Dentist Chair Profile load `< 100 ms`
  - Peak Realtime connections `≤ 110`
  - Zero dropped WebSocket updates on reception & dentist screens

```javascript
// Conceptual k6 Atomic Race-Condition Test (test-double-booking.js)
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  scenarios: {
    race_100_users: {
      executor: 'per-vu-iterations',
      vus: 100,
      iterations: 1,
      maxDuration: '30s',
    },
  },
};

export default function () {
  const payload = JSON.stringify({
    doctor_id: __ENV.TEST_DOCTOR_ID,
    service_type_id: __ENV.TEST_SERVICE_ID,
    start_time: '2026-12-01T10:00:00+01:00',
  });
  const res = http.post(`${__ENV.API_URL}/api/appointments`, payload, {
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${__ENV.TEST_JWT}` },
  });
  check(res, {
    'either 201 Winner or 409 Clean Reject': (r) => r.status === 201 || r.status === 409,
  });
}
```

---

## 3. Backup & Disaster Recovery Checklist

> [!CAUTION]
> **Never rely on a single copy of medical data — and never leave backups untested.**

- **During Free Pilot:** Run a daily scheduled external `pg_dump` backup encrypted at rest to private cloud storage (and test restoring it to a staging database once a month).
- **On Supabase Pro (Live Production):** Enable **Daily Automated Backups + Point-in-Time Recovery (PITR)** plus an independent encrypted weekly offsite snapshot.
- **Retention Alignment:** Make sure your backup expiration period matches your clinic's medical privacy & legal retention rules (especially when pruning visits older than the Last 3).

---

> [!TIP]
> **Finish with [`Chapter 07 — Implementation Roadmap`](../07-implementation-roadmap/README.md)** for the exact phase-by-phase build order to turn this blueprint into working software.
