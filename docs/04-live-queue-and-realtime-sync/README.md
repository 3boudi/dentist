# 04 · Live Queue Pipe, EWMA Dynamic ETA & Scoped Realtime Sync

> **Plain-English Purpose:** How Today's Waiting Room stays strictly separated from future bookings (`Days 2–30`), recalculates live wait times using the dentist's self-learned EWMA speeds, and syncs screens in `< 300 ms` while using `< 14%` of the fixed `200` WebSocket ceiling!

![Today Live Queue Pipe & Scoped Broadcast](../../assets/diagrams/03-live-queue-sync.svg)

---

## 🚧 The Golden Separation Rule: Future Horizon vs. Today's Live Queue

Mixing 4 weeks of future requests with today's waiting room wastes WebSocket connections and slows queries. We enforce a strict wall between the two:

| Dimension | Future Schedule (`Days 2–30`) | Today's Live Queue Pipe (`Today ONLY`) |
|---|---|---|
| **WebSocket Sockets** | **`0` live connections** (standard cached reads!) | Active sockets ONLY for checked-in/today patients + Dentist + optional Desk (`~27 / 200` sockets) |
| **PostgreSQL Index** | B-tree date range + `btree_gist` exclusion lock | Tiny partial index: `WHERE status IN ('arrived', 'waiting', 'in_consultation')` |
| **Update Mechanism** | On-demand TanStack Query + Approval/Counter-Offer push | `< 300 ms` Scoped Realtime Broadcast (`3` recipients/event) |

---

## 🔄 Complete Solo-Clinic Appointment Lifecycle (11 Clear States)

| State | Meaning | Triggered By | Slot Locked? |
|---|---|---|---|
| `pending_approval` | Patient requested a free slot; waiting for dentist review | Patient | ✅ Yes (`GiST`) |
| `counter_proposed` | Dentist atomically swapped slot to a better open time | Solo Dentist | ✅ Yes (`GiST`) |
| `confirmed` | Approved by dentist (or patient accepted counter-offer / Emergency Resume shifted slot) | Dentist / Patient / Resume Engine | ✅ Yes (`GiST`) |
| `paused_by_emergency` | Clinic frozen due to emergency; original priority saved (no time yet) | Solo Dentist 🚨 | ⏸ Held in priority queue |
| `arrived` | Patient physically arrived on appointment day | Dentist / Receptionist | ✅ Yes |
| `waiting` | Seated inside Today's Live Queue Pipe (`#1`, `#2`, `#3`...) | Dentist / Receptionist | ✅ Yes |
| `in_consultation` | Currently in the solo dentist's chair (`started_at` recorded) | Solo Dentist | ✅ Yes |
| `completed` | Visit finished (`completed_at` triggers EWMA learner + permanent stats `+1`) | Solo Dentist | Historical (Last-3 Hot) |
| `absent` | No-show (`absent_count + 1`; slot immediately opened) | Dentist / Receptionist | ❌ Released |
| `rejected` | Dentist declined request | Solo Dentist | ❌ Released |
| `cancelled` | Patient or dentist cancelled (`cancelled_count + 1`) | Patient / Dentist | ❌ Released |

---

## ⏱️ EWMA-Powered Dynamic Live ETA Formula

Whenever a chair session finishes early, runs `+12 min` over, or a waiting patient is marked `absent`, the Live Queue Pipe recalculates every waiting patient's ETA automatically using **learned treatment durations** instead of stale fixed guesses:

$$\text{ETA}(k) = \max\Big(0,\; \text{active\_duration}_{\text{in\_chair}} - (\text{now} - \text{started\_at})\Big) + \sum_{i=1}^{k-1} \text{treatments.active\_duration\_min}_i$$

- **Smart `"Leave Home Now"` Trigger:** When a confirmed patient's dynamic ETA drops to `≤ 20 minutes` (and they haven't arrived yet), the background worker sends a lightweight push/SMS alert so they walk into the clinic right before their turn — eliminating overcrowded waiting rooms!

---

## 📡 Scoped Realtime Broadcast (`3` Recipients/Event vs. `82+` Global)

Broadcast sends only tiny `~180-byte` invalidation signals (never raw medical data) to **3 narrow topics**:
1. `dentist:chair` (Solo Dentist dashboard)
2. `clinic:queue` (Optional Reception Desk tablet)
3. `patient:{patient_id}:status` (Strictly the `1` affected patient!)

Under our **Heavy `3x` safety margin**, Scoped Broadcast uses only **`52,650` messages / month** (`2.6%` of the fixed `2,000,000` ceiling!), whereas naive Global Broadcast wastes `> 95%` of messages and saturates the limit!

---

## 🔗 Deep Dive

- Read how TanStack Query, `400 ms` search debounce, keyset cursors, and Wi-Fi backoff shield the `5 GB` bandwidth & `500 MB` RAM limits in [Performance & Caching Shield (`performance-and-caching.md`)](performance-and-caching.md)
