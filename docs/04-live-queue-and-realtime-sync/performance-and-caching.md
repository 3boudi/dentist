# Performance, Bandwidth & Fixed-Hardware Caching Shield

> **Plain-English Purpose:** Humans click tabs rapidly, refresh pages, and type search queries letter-by-letter — multiplying theoretical backend load by **`5x`**. Here are the exact `$0` frontend + database shields that cut reads by **`~70%`** and keep our solo clinic safely inside **`500 MB RAM`** and **`5 GB/month`** dynamic bandwidth!

![Performance & Bandwidth Cache Shield](../../assets/diagrams/05-performance-and-security-shield.svg)

---

## 🛡️ The 5 Mandatory `$0` Performance Shields

| # | Shield | What Breaks Without It | Exact `$0` Implementation | Impact on Fixed Hardware |
|---|---|---|---|---|
| **1** | **Static CDN Frontend Shell** | Serving `80 KB` HTML/JS/CSS from the backend burns gigabytes of egress | Deploy Next.js static assets & public clinic pages on Vercel/Cloudflare CDN | **`0 KB`** database bandwidth for page loads! |
| **2** | **TanStack Query RAM Cache** | Jumping between Calendar, Queue, and Patient Chair triggers a `5x` query storm | `staleTime: 60_000` (schedules), `300_000` (treatments); surgical `invalidateQueries()` ONLY on Broadcast ping | Cuts backend reads & bandwidth by **`~70%`** (`5x → 1.5x`)! |
| **3** | **`400 ms` Search Debounce + Keyset Cursor** | Typing `"Mohamed"` fires 7 `LIKE` queries; `OFFSET 5000` scans thousands of rows | Wait `400 ms` after last keystroke (`7 → 1` query); paginate `25` rows via `WHERE (start_time, id) < ($1, $2)` | Keeps payloads tiny (`5–20 KB`) and protects `500 MB RAM`! |
| **4** | **Today-Only WebSocket Policy** | Connecting 200+ future-week browsers hits the hard `200`-socket wall | Only subscribe patients whose appointment date `= TODAY`; auto-disconnect idle browsers after 3 min | Drops peak live sockets from `82–220` down to **`27 / 200`** (`13.5%`)! |
| **5** | **Transaction Pooler + Wi-Fi Backoff** | Bursts or Wi-Fi drops flood the `~60` direct PostgreSQL connections | Route server queries through Transaction Pooler (`port 6543`); exponential reconnect backoff (`1s → 2s → 4s → 30s + jitter`) | Zero connection exhaustion and calm recovery after clinic Wi-Fi drops! |

---

## 📐 Concrete Payload Budget (Heavy `3x` Safety Margin)

With all 5 shields active on a busy solo clinic (`25` daily cap, `120` 24/7 requests/day, `2` clinic screens):

| Multiplier Mode | Logical Ops / Month | Dynamic JSON Bandwidth / Mo | `%` of Fixed `5 GB` Limit |
|---|---:|---:|---:|
| **Baseline (`1.0x`)** | `33,420` | `291.7 MB` | `5.7%` |
| **Normal Clinic (`1.5x`)** | `50,130` | `437.5 MB` | `8.5%` |
| **Heavy Safety (`3.0x`)** | `100,260` | **`0.85 GiB` (`875 MB`)** | **`17.1%` ✅** |
| **Cache OFF Storm (`5.0x`)** | `167,100` | `1.42 GiB` *(spikes > 5 GB under high load!)* | `28.5%+` ⚠️ |

---

## 🔗 Next Chapter

- Learn how the Dentist Chair View loads allergies, 5 permanent counters, and the Last 3 Visits in `< 100 ms` while saving `85%` of PostgreSQL disk space in [Chapter 05 — Patient Clinical Memory & Solo Schema](../05-patient-profile-and-clinical-memory/README.md)
