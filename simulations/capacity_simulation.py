#!/usr/bin/env python3
"""
Solo Dentist Clinic Smart Management System — Fixed Hardware Capacity,
EWMA Adaptive Duration & Keep-Last-3 Retention Simulator
=========================================================================
Strictly 1 Solo Dentist (1 Chair, 1 Calendar) running inside a Fixed
Disposable Server Hardware Budget ($0 — no paid plan assumptions):
  - Database Disk       : 500 MB (350 MB safe working zone)
  - Database Compute    : 500 MB RAM · 2 Shared ARM vCPU · ~60 direct conns
  - Dynamic Bandwidth   : 5.0 GB / month (static site shell = 0 KB via CDN)
  - Object File Storage : 1.0 GB (text-only records + gzip archive; offline X-rays)
  - Live WebSockets     : 200 peak concurrent connections
  - Realtime Messages   : 2,000,000 messages / month
  - Serverless Compute  : 500,000 invocations / month
  - Monthly Active Auth : 50,000 MAU

Matches `interactive-guide/simulator.js` 1:1.

Usage:
    python simulations/capacity_simulation.py
"""

from dataclasses import dataclass
import math


@dataclass(frozen=True)
class SoloClinicWorkload:
    max_patients_per_day: int = 25          # Strict solo dentist daily cap
    booking_requests_per_day: int = 120     # 24/7 requests incl. pending/counter/cancelled
    staff_screens: int = 2                  # 1 Solo Dentist Chair + 1 optional Reception Desk
    online_browsers_peak: int = 80          # Peak concurrent browsers
    work_hours: int = 10                    # Workday hours (minus 45m sterilization/lunch break)
    learned_duration_min: int = 15          # EWMA self-learned avg visit duration
    days_per_month: int = 30
    days_per_year: int = 365


@dataclass(frozen=True)
class FixedServerHardware:
    db_disk_mb: float = 500.0
    db_safe_mb: float = 350.0
    ram_mb: float = 500.0
    vcpu: str = "2 Shared ARM vCPU"
    direct_conns: int = 60
    egress_gb: float = 5.0
    storage_gb: float = 1.0
    rt_conns: int = 200
    rt_msgs_mo: int = 2_000_000
    compute_calls_mo: int = 500_000
    mau_mo: int = 50_000


def compute_ewma_step(old_avg: float, actual_min: float, completed_samples: int) -> dict[str, float | int | bool]:
    """O(1) Adaptive Treatment Duration EWMA Learner (matches simulator.js)."""
    if actual_min < 3.0 or actual_min > old_avg * 2.5:
        return {
            "ignored_outlier": True,
            "next_avg": round(old_avg, 1),
            "next_samples": completed_samples,
            "slot_minutes": int(math.ceil(old_avg / 5.0) * 5),
        }
    next_samples = completed_samples + 1
    if next_samples <= 10:
        next_avg = ((old_avg * completed_samples) + actual_min) / next_samples
    else:
        next_avg = (0.80 * old_avg) + (0.20 * actual_min)
    return {
        "ignored_outlier": False,
        "next_avg": round(next_avg, 1),
        "next_samples": next_samples,
        "slot_minutes": int(math.ceil(next_avg / 5.0) * 5),
    }


def compute_baseline_daily_actions(w: SoloClinicWorkload) -> tuple[int, int, float, float]:
    """
    Logical backend actions and dynamic JSON bandwidth (KB/day) for 1 solo dentist.
    Static Next.js HTML/JS/CSS shell loads from CDN (0 KB DB egress).
    """
    b_scale = w.booking_requests_per_day / 120.0
    t_scale = w.max_patients_per_day / 25.0

    patient_actions = [
        ("Open clinic portal (static CDN shell)", 120 * b_scale, 0.0),
        ("Sign up / Login (one-time registration)", 120 * b_scale, 3.0),
        ("Fetch treatments (EWMA) + open slots", 120 * b_scale, 20.0),
        ("Submit booking request (pending_approval)", 120 * b_scale, 5.0),
        ("View doctor approval / counter-offer", 120 * b_scale, 8.0),
        ("Check appointment & live ETA (2x/day)", 240 * b_scale, 10.0),
        ("Accept counter-offer / cancel request", 15 * b_scale, 5.0),
    ]
    clinic_actions = [
        ("Solo dentist + optional desk login", w.staff_screens, 3.0),
        ("Initial dashboard bootstrap", w.staff_screens, 80.0),
        ("Review pending approvals & counter-propose", 120 * b_scale, 6.0),
        ("View daily solo schedule", 30, 40.0),
        ("Search patient profile (400ms debounced)", 25 * t_scale, 15.0),
        ("Queue status + finish visit + EWMA update", 50 * t_scale, 5.0),
        ("View today live queue", 30, 15.0),
    ]

    p_ops = int(round(sum(c for _, c, _ in patient_actions)))
    c_ops = int(round(sum(c for _, c, _ in clinic_actions)))
    p_mb = sum(c * kb for _, c, kb in patient_actions) / 1024.0
    c_mb = sum(c * kb for _, c, kb in clinic_actions) / 1024.0
    return p_ops, c_ops, p_mb, c_mb


def compute_hot_db_growth_mb(w: SoloClinicWorkload, retention: str = "keep3_archive", audit_factor: float = 1.35) -> tuple[float, float]:
    """Hot PostgreSQL disk growth (Year 1 and Year 3) under fixed 500 MB cap."""
    booking_kb = 1.5
    visit_kb = 2.0
    profile_kb = 1.0
    overhead = 1.5
    raw_daily_kb = (
        w.booking_requests_per_day * booking_kb
        + w.max_patients_per_day * visit_kb
        + (w.booking_requests_per_day * 0.45) * profile_kb
    ) * overhead
    raw_yr1_mb = (raw_daily_kb * w.days_per_year) / 1024.0
    if retention == "keep_all":
        return raw_yr1_mb * audit_factor, raw_yr1_mb * audit_factor * 3.0
    return raw_yr1_mb * audit_factor * 0.42, raw_yr1_mb * audit_factor * (0.42 + 2 * 0.28)


def compute_keep_last_n_savings(
    patients: int = 10_000,
    historical_visits_per_patient: int = 20,
    keep_last_n: int = 3,
    appointment_kb: float = 1.5,
    consultation_kb: float = 2.0,
    overhead_factor: float = 1.5,
) -> dict[str, float]:
    """Keep-Last-3 hot table savings benchmark (10,000 patients x 20 visits)."""
    before_rows = patients * historical_visits_per_patient
    after_rows = patients * min(historical_visits_per_patient, keep_last_n)
    pruned = max(0, before_rows - after_rows)
    reduction_pct = (pruned / before_rows) * 100.0 if before_rows else 0.0
    saved_mb = (pruned * (appointment_kb + consultation_kb) * overhead_factor) / 1024.0
    return {
        "before_appointments": before_rows,
        "after_appointments": after_rows,
        "pruned_visits": pruned,
        "total_rows_pruned": pruned * 2,
        "reduction_pct": reduction_pct,
        "saved_mb": saved_mb,
    }


def main() -> None:
    w = SoloClinicWorkload()
    hw = FixedServerHardware()

    p_ops, c_ops, p_mb, c_mb = compute_baseline_daily_actions(w)
    base_ops_day = p_ops + c_ops
    base_mb_day = p_mb + c_mb

    usable_mins = w.work_hours * 60 - 45
    chair_mins = w.max_patients_per_day * w.learned_duration_min
    chair_pct = (chair_mins / usable_mins) * 100.0

    # Scoped Broadcast: Solo Dentist + optional Reception Desk + 1 Affected Patient = 3 recipients
    recipients_scoped = w.staff_screens + 1
    events_day = w.booking_requests_per_day + (w.max_patients_per_day * 3)
    # Today-Only WebSockets: only today's active queue patients + 2 staff screens
    peak_sockets_today = w.staff_screens + min(w.online_browsers_peak, w.max_patients_per_day)
    max_mau = w.booking_requests_per_day * w.days_per_month + w.staff_screens

    db_yr1_keep3, db_yr3_keep3 = compute_hot_db_growth_mb(w, "keep3_archive")
    db_yr1_all, db_yr3_all = compute_hot_db_growth_mb(w, "keep_all")

    print("=" * 80)
    print("SOLO DENTIST CLINIC — FIXED SERVER HARDWARE LIMITS & EWMA SIMULATION")
    print("=" * 80)
    print(
        f"Solo Dentist Profile: 1 Doctor | Cap {w.max_patients_per_day} pts/day | "
        f"{w.booking_requests_per_day} reqs/day (24/7) | {w.work_hours}h day (-45m break) | "
        f"EWMA avg {w.learned_duration_min} min"
    )
    print(
        f"Fixed Hardware Budget: {hw.db_disk_mb:.0f} MB Disk | {hw.ram_mb:.0f} MB RAM / {hw.vcpu} | "
        f"{hw.egress_gb:.0f} GB BW/mo | {hw.storage_gb:.0f} GB Vault | {hw.rt_conns} Sockets | "
        f"{hw.rt_msgs_mo:,} RT Msgs | {hw.compute_calls_mo:,} Compute"
    )
    print()

    print("1. TRAFFIC MULTIPLIERS (Baseline 1x | Normal 1.5x | Heavy 3x | Cache OFF 5x)")
    print("-" * 80)
    print(f"{'Scenario':<18} {'Ops/Day':>10} {'Ops/Mo':>11} {'Bandwidth/Mo':>13} {'Scoped RT/Mo':>14}")
    for label, mult in [("Baseline (1.0x)", 1.0), ("Normal (1.5x)", 1.5), ("Heavy (3.0x)", 3.0), ("Cache OFF (5.0x)", 5.0)]:
        ops_day = int(round(base_ops_day * mult))
        ops_mo = ops_day * w.days_per_month
        egress_mo_mb = base_mb_day * mult * w.days_per_month
        rt_mo = int(round(events_day * recipients_scoped * mult * w.days_per_month))
        bw_str = f"{egress_mo_mb/1024:.2f} GiB" if egress_mo_mb >= 1024 else f"{egress_mo_mb:.1f} MB"
        print(f"{label:<18} {ops_day:>10,} {ops_mo:>11,} {bw_str:>13} {rt_mo:>14,}")

    print()
    print("2. HEAVY (3x SAFETY MARGIN) VS. FIXED SERVER HARDWARE CEILINGS")
    print("-" * 80)
    heavy_egress_gb = (base_mb_day * 3.0 * w.days_per_month) / 1024.0
    heavy_rt_mo = int(round(events_day * recipients_scoped * 3.0 * w.days_per_month))
    compute_calls_mo = (w.booking_requests_per_day * 2 + w.max_patients_per_day * 2) * w.days_per_month + 60
    checks = [
        ("Solo Chair Cap (EWMA)", f"{chair_mins}m / {usable_mins}m", "100% Day", chair_pct),
        ("PostgreSQL Disk (Yr 1->3)", f"{db_yr1_keep3:.0f}->{db_yr3_keep3:.0f} MB", f"{hw.db_disk_mb:.0f} MB", db_yr3_keep3 / hw.db_disk_mb * 100),
        ("Monthly Dynamic Bandwidth", f"{heavy_egress_gb:.2f} GiB", f"{hw.egress_gb:.1f} GB", heavy_egress_gb / hw.egress_gb * 100),
        ("Today-Only WebSockets", f"{peak_sockets_today}", f"{hw.rt_conns}", peak_sockets_today / hw.rt_conns * 100),
        ("Scoped Realtime Msgs/Mo", f"{heavy_rt_mo:,}", f"{hw.rt_msgs_mo:,}", heavy_rt_mo / hw.rt_msgs_mo * 100),
        ("Serverless Compute/Mo", f"{compute_calls_mo:,}", f"{hw.compute_calls_mo:,}", compute_calls_mo / hw.compute_calls_mo * 100),
        ("Monthly Active Auth (MAU)", f"{max_mau:,}", f"{hw.mau_mo:,}", max_mau / hw.mau_mo * 100),
    ]
    for metric, used, limit, pct in checks:
        status = "SAFE" if pct < 70 else ("WARN" if pct < 95 else "SATURATED")
        print(f"  [{status:<9}] {metric:<27} Used: {used:<16} Limit: {limit:<10} ({pct:5.1f}%)")

    print()
    print("3. ADAPTIVE TREATMENT DURATION (EWMA) DEMO — ROOT CANAL EXAMPLE")
    print("-" * 80)
    ewma_ex = compute_ewma_step(old_avg=30.0, actual_min=38.0, completed_samples=14)
    print(f"  Previous learned avg (14 visits): 30.0 min | Finished visit actual: 38.0 min")
    print(f"  Formula: 0.80 * 30.0 + 0.20 * 38.0 = {ewma_ex['next_avg']} min -> Next Slot Block: {ewma_ex['slot_minutes']} min (O(1), 0 extra rows)")
    outlier_ex = compute_ewma_step(old_avg=30.0, actual_min=95.0, completed_samples=14)
    print(f"  Outlier Guard (95.0 min > 2.5x avg): ignored={outlier_ex['ignored_outlier']}, stays {outlier_ex['next_avg']} min")

    print()
    print("4. KEEP-LAST-3 RETENTION & $0 AUTOMATION PROTECTION")
    print("-" * 80)
    ret = compute_keep_last_n_savings()
    print(f"  Hot DB Growth (Keep-ALL Yr 3)  : {db_yr1_all:.0f} -> {db_yr3_all:.0f} MB / 500 MB (RISK!)")
    print(f"  Hot DB Growth (Keep-Last-3 Yr3): {db_yr1_keep3:.0f} -> {db_yr3_keep3:.0f} MB / 500 MB (SAFE!)")
    print(f"  10k Patients x 20 Visits Saved : {ret['total_rows_pruned']:,} rows ({ret['reduction_pct']:.1f}%), ~{ret['saved_mb']:.1f} MB reclaimed")
    print("  7-Day Idle Pause Defense ($0)  : Daily GitHub Actions health-check ping (SELECT 1)")
    print("  Backup Protection ($0)         : Nightly GitHub Actions encrypted pg_dump export")
    print("  X-Ray Storage Discipline ($0)  : Keep raw 2 MB X-rays offline on clinic PC (0 KB cloud)")


if __name__ == "__main__":
    main()
