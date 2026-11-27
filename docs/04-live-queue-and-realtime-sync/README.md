# Chapter 04 — Live Waiting Queue & Smart Arrival Timing

> **In One Minute:** A patient booked for next Thursday is **not** sitting in today's waiting room. By strictly separating **Future Appointments** from **Today's Live Queue**, the system tracks every checked-in patient in real time, recalculates wait times whenever a treatment runs long or finishes early, and notifies upcoming patients **before they leave home**.

---

## 1. Visual Live Queue & Scoped Sync Architecture

![Live Waiting Queue and Dynamic Real-Time Sync](../../assets/diagrams/03-live-queue-sync.svg)

---

## 2. The Golden Rule: Separate Future Bookings from Live Queue

| Dimension | Appointment Scheduling Engine | Live Queue Engine |
|---|---|---|
| **Scope** | Days `1` to `30` in the future | **Today only** (active clinic session) |
| **Who is inside?** | Every patient with a reserved slot | Only patients arriving / checked-in / next up today |
| **Updates needed** | On booking, reschedule, or cancel | On arrival, chair entry, consultation finish, or delay |
| **Realtime stream** | Low frequency | Live clinic desk + affected patients' phones |

---

## 3. Complete Patient Visit Lifecycle (State Machine)

Every appointment moves cleanly through a deterministic lifecycle — recording exact timestamps (`arrived_at`, `started_at`, `completed_at`) for real clinic analytics:

```mermaid
stateDiagram-v2
    [*] --> booked : Patient books 24/7 (Atomic Lock)
    booked --> cancelled : Patient or clinic cancels (Slot re-opens!)
    booked --> absent : No-show past grace window (absent_count +1)
    booked --> arrived : Receptionist checks patient in
    arrived --> waiting : Enters Today's Live Queue (ETA calculated)
    waiting --> in_consultation : Dentist calls patient to chair (started_at)
    in_consultation --> completed : Dentist saves treatment & finishes (completed_at)
    completed --> [*]
    cancelled --> [*]
    absent --> [*]
```

---

## 4. Dynamic Wait-Time Recalculation (Never Static!)

> [!WARNING]
> **WATCH OUT — Never Freeze Wait Times at 8:00 AM:**
> Dental care is unpredictable: a simple checkup may finish 5 minutes early, while a root canal may take 10 extra minutes. A static morning schedule immediately becomes wrong by 9:30 AM.

### How Live ETA Works Simply
Whenever **any** of these events happens:
1. Dentist clicks **Start Consultation** (`started_at`)
2. Dentist clicks **Finish Consultation** (`completed_at`)
3. Current visit exceeds planned duration by `> 5 minutes`
4. A patient is marked **Absent** (removing them from the queue immediately speeds up everyone behind them!)

The Live Queue Engine computes each waiting patient's live ETA:

$$\text{ETA}_i = \text{Remaining Time of Current Chair Patient} + \sum_{k=1}^{i-1} \text{Expected Duration}_k$$

*(Where $\text{Expected Duration}_k$ blends the service's planned duration with the dentist's rolling actual average for that treatment!)*

### Real-World Example (4 Patients)
- **#1 Ahmed (In Chair):** Root Canal planned for 30 min → runs `40 min` (`+10 min`).
- **#2 Mohamed (Checked-in, Next):** Sees live ETA drop to `~4 min` — stays calm in waiting room.
- **#3 Sara (Waiting):** Old ETA `12 min` → live screen and phone update smoothly to `~22 min`.
- **#4 Ali (Still at Home):** Instead of sitting in a crowded waiting room for 45 minutes, Ali stays home until his phone receives a smart arrival push: **"Your turn is ~20 minutes away — please head to the clinic now!"**

---

## 5. Scoped Real-Time Broadcast (Zero Polling, Ultra-Low Messages)

When Ahmed finishes his consultation, the server publishes a **single tiny broadcast signal** — strictly scoped so **only people who actually need the update receive it**:

| Scoped Channel | Subscribers | What Updates Instantly |
|---|---|---|
| `clinic:{clinic_id}:queue` | Receptionist Desk + Waiting Room TV (`~4` screens) | Queue list order & ETAs refresh without page reload. |
| `clinic:{clinic_id}:doctor:{doctor_id}` | Dr. Karim's Chair Screen (`1` screen) | Next patient (#2 Mohamed) appears with his clinical profile ready. |
| `clinic:{clinic_id}:patient:{patient_id}` | Only the affected patient (`1` phone) | Live ETA badge & "Leave for clinic now" alert. |

Result: **6 recipients per event** (5 staff + 1 patient) instead of broadcasting to all 100 online users — keeping Heavy `3x` monthly Realtime traffic at just **`135,000` messages / `2,000,000` Free limit (`6.8%`)**!

---

> [!TIP]
> **Read Next:** What happens when human staff click between tabs, type in search boxes, and leave dashboards open 24 hours? See how we eliminate `5x` redundant requests in [`performance-and-caching.md`](performance-and-caching.md).
