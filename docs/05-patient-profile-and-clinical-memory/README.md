# Chapter 05 — Patient Profile & Clinical Memory

> **In One Minute:** Solves **Dentist Problem #2** — *"What does this patient have, and what did I do last time?"* Patients register their personal details **once**, and the instant they sit in the dental chair, the doctor sees **medical alerts**, **lifetime attendance counters**, and their **last 3 completed visits & treatments** in `< 100 ms` — while keeping the database compact and blazing fast forever.

---

## 1. Visual Patient Profile & Retention Engine

![Instant Patient Profile and Keep-Last-3 Retention Engine](../../assets/diagrams/04-patient-profile-retention.svg)

---

## 2. Two Sides of the Patient Profile

### A. For the Patient — Register Once, Never Re-Type
- When Ahmed creates an account on the 24/7 website, his `patients` profile (`full_name`, `phone`, `birth_date`, `clinic_id`) is permanently linked to his login account.
- Every future booking takes **2 clicks** (pick dentist/treatment + pick free slot) — zero repetitive forms.
- Ahmed can check his upcoming appointments, live queue ETA, or cancel anytime.
- **Privacy separation:** Ahmed can edit his contact info and view his booking schedule, while **private clinical notes & diagnoses are protected by role-based RLS** and editable only by authorized dentists.

### B. For the Dentist — The "2-Second Chair View"
When Ahmed enters the consultation room, Dr. Karim's screen automatically opens **four crystal-clear zones** (zero digging through paper folders):

| Screen Zone | Answers This Doctor Question | Exact Contents Shown |
|---|---|---|
| **1. Medical Alert Banner (Rose)** | *"What does this patient have that could be dangerous today?"* | Drug allergies (e.g., *Penicillin*), chronic conditions (*Diabetes, Hypertension, Blood Thinners*), anesthesia notes. |
| **2. Lifetime Reliability Chips** | *"Does this patient show up reliably?"* | `total_bookings`, `attended_count`, `consulted_count`, `absent_count`, `cancelled_count` (pre-computed integers — instant read!). |
| **3. Last 3 Completed Visits (Hot Table)** | *"What tooth & treatment did we do last time?"* | The **3 most recent completed visits**: Date, Service, Tooth/Area, Diagnosis, Treatment Performed, Clinical Notes, Follow-up Plan. |
| **4. All Upcoming Future Bookings** | *"When are we seeing them next?"* | Every reserved future slot (never pruned!). |

---

## 3. Why Keep-Last-3 + Lifetime Counters Is So Fast

Instead of scanning 20–100 historical appointment rows every time a doctor opens a profile (and letting the PostgreSQL database bloat over years):

1. **Lifetime Statistics Never Disappear:** Stored as 5 tiny `INTEGER` columns directly on `patients` (~20 bytes per patient = just `200 KB` for `10,000` patients!). Updated atomically whenever an appointment reaches a final state — **and NEVER decremented when old rows are pruned**.
2. **Hot Clinical Window = Always Instant:** Keeping only the **latest 3 completed appointments + their 3 consultations** in the hot tables means:
   - The Dentist Chair query always reads at most **3 rows** per patient (`O(1)` instant response forever!).
   - For `10,000` patients who each visited `20` times (`200,000` appointments + `200,000` consultations):
     - Active rows shrink from `200,000 → 30,000` per table (**`85%` reduction!**).
     - Estimated database storage saved: **`~870 MB`** (including 1.5x PostgreSQL index/TOAST overhead).
3. **All Future Appointments Are Protected:** Pruning logic strictly targets `status = 'completed'` rows ranked `#4+` oldest — future appointments are **never touched**.

---

## 4. Compliance & Safety Warning (Hard Delete vs. Cold Archive)

> [!CAUTION]
> **Medical Record Legal Compliance (Algeria & Healthcare Standards):**
> Based on your decision in the design blueprint, the retention engine supports **Keep Last 3 Completed Visits + Prune Older Rows**.
>
> **HOWEVER — before activating permanent auto-deletion on real patient data:**
> 1. Verify **Algerian legal medical-record retention periods** for dental clinics (medical charts often carry mandatory retention years).
> 2. Verify your **database backup retention window** so deleted records behave according to your privacy policy.
> 3. **Recommended Production Toggle:** Keep the exact same **85% hot-PostgreSQL savings** by copying rows `#4+` into an **encrypted Cold Archive (`medical_archive` / encrypted object storage)** right before removing them from the hot tables — giving you **both** tiny fast active tables **and** zero legal risk of lost patient history!

---

> [!TIP]
> **Read Next:** Inspect the full production PostgreSQL schema, ER diagram, idempotent counter triggers, and safe transactional Keep-Last-3 SQL in [`retention-and-database-schema.md`](retention-and-database-schema.md).
