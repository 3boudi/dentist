# High-Performance Sync & Caching Shield (Taming 5x Human Traffic)

> **In One Minute:** Real humans do not use apps cleanly — receptionists jump back and forth between tabs, type letter-by-letter into search bars, refresh pages, and leave screens open for 24 hours. Without smart caching, human habits multiply database requests by **5x**. With a **4-layer client & sync shield**, the app stays instant (`< 100 ms`) while cutting backend reads by **~70%**.

---

## 1. Visual Performance Shield

![High-Performance Sync Shield and Multi-Tenant SaaS Isolation](../../assets/diagrams/05-multitenant-performance-flow.svg)

---

## 2. Why Leaving a Dashboard Open 24 Hours Does NOT Hammer the Database

A common fear is: *"If 5 clinic staff leave the dashboard open 24 hours a day, won't it burn through all our API requests?"*

**No — if built correctly!**
- ❌ **Bad Design (Polling every 5s):** `5 screens × 12 req/min × 60 × 24 = 86,400 wasted requests EVERY DAY` even at 3:00 AM when nobody is there!
- ✅ **Our Design (Idle WebSocket + Scoped Broadcast):** An open Supabase Realtime WebSocket sits quietly consuming **zero API requests** during idle hours. Traffic flows **only** when a real booking, check-in, or consultation change actually happens!

---

## 3. Turning Every Chaotic Human Habit into a Calm Backend Pattern

| Chaotic Human Behavior | Naive App Problem | High-Performance Solution | Bandwidth & Request Savings |
|---|---|---|---|
| **Switching tabs 20x/hour** | Re-fetches full schedule & patient list on every click. | **TanStack Query (React Query) Cache** (`staleTime: 60s–5m`). | Reuses cached memory instantly (`0 ms`, `0` network calls). |
| **Typing `"Ahmed"` in search** | Fires 5 SQL queries (`A`, `Ah`, `Ahm`, `Ahme`, `Ahmed`). | **300–500 ms Debounce** before sending query. | **80% fewer search queries** (`5 → 1`). |
| **Opening clinic patient list** | Loads all 10,000 patients at once (`15+ MB` JSON). | **Keyset / Cursor Pagination** (`LIMIT 25` per page). | Tiny `~20 KB` responses, constant fast SQL plan. |
| **Opening patient profile** | Fetches entire 10-year visit history every time. | **Summary First + Lazy Details** (Header + Counters + Last 3 Visits). | `< 100 ms` chair load, minimal Egress. |
| **Receiving a Realtime event** | Broadcasts giant full-table rows to all 100 users. | **Scoped Supabase Broadcast** sending tiny `{ event, id }` signals → surgical `queryClient.invalidateQueries()`. | **90%+ fewer Realtime messages & bytes.** |
| **Unstable clinic Wi-Fi drops** | Reconnect loop hammers server every 500 ms. | **Exponential Backoff** (`1s → 2s → 4s → 8s → max 30s` + jitter). | Prevents accidental self-DDoS during internet hiccups. |

---

## 4. Real Impact on Monthly Backend Actions

Starting from our verified baseline of **`50,400` logical backend actions/month** (`1,680/day` for 1 busy clinic):

| Engineering Quality | Human Multiplier | Monthly Actions | Monthly Egress | Verdict |
|---|---:|---:|---:|---|
| **Optimized with Cache + Debounce** | `1.2x` | `60,480` | `~591 MB` | ⚡ Target production design |
| **Normal Human Interaction** | `1.5x` | `75,600` | `738 MB` | ✅ Smooth & effortless |
| **Heavy Busy Clinic Interaction** | `3.0x` | `151,200` | `1.48 GB` | ✅ Still only `29.5%` of 5 GB Free quota |
| **Unoptimized Naive App (No Cache)** | `5.0x` | `252,000` | `~2.46 GB` | ⚠️ Avoidable waste — eliminated by this shield |

> [!TIP]
> **KEY IDEA — Broadcast Over Postgres Changes at Scale:**
> Supabase recommends **Realtime Broadcast** for high-fanout or multi-tenant real-time UIs rather than binding every client directly to raw `postgres_changes` listeners, because Broadcast avoids per-subscriber RLS re-evaluation overhead inside the WAL replication worker while still letting you authorize channel access via JWT!

---

> [!TIP]
> **Continue to [`Chapter 05 — Patient Profile & Clinical Memory`](../05-patient-profile-and-clinical-memory/README.md)** to see how we solve **Dentist Problem #2** (*"What does this patient have, and what did I do last time?"*).
