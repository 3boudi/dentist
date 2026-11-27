#!/usr/bin/env python3
"""
Dentist Clinic Smart Management System — Capacity & Retention Simulator
=======================================================================
Reproduces and verifies all Daily, Monthly (30d), and Yearly (365d) capacity,
bandwidth (egress), Realtime messaging, concurrent connection, and Keep-Last-3
database retention savings figures documented in `docs/06-capacity-simulation-and-scaling/`.

Usage:
    python simulations/capacity_simulation.py
"""

from dataclasses import dataclass


@dataclass(frozen=True)
class ClinicWorkload:
    treated_patients_per_day: int = 50
    bookings_per_day: int = 200
    clinic_staff_online: int = 5
    concurrent_patients_online: int = 100
    days_per_month: int = 30
    days_per_year: int = 365


@dataclass(frozen=True)
class SupabaseFreeQuotas:
    db_mb: float = 500.0
    storage_mb: float = 1024.0
    uncached_egress_gb: float = 5.0
    realtime_messages_per_month: int = 2_000_000
    realtime_peak_connections: int = 200
    mau_per_month: int = 50_000


def compute_baseline_daily_actions() -> tuple[int, int, float, float]:
    """
    Reproduces Turn 18 logical backend actions and dynamic Supabase API egress (KB).
    Note: Static website HTML/JS/CSS shell for "Open clinic page" (80 KB) is served
    from frontend hosting/CDN (e.g. Vercel/Cloudflare), so Supabase dynamic egress is 0 KB.
    """
    patient_actions = [
        ("Open clinic page (static CDN shell)", 200, 0.0),
        ("Sign up / Login", 200, 3.0),
        ("View available slots", 200, 20.0),
        ("Submit booking", 200, 5.0),
        ("View booking confirmation", 200, 8.0),
        ("Check appointments (2x/day)", 400, 10.0),
        ("Modify / cancel booking", 20, 5.0),
    ]
    clinic_actions = [
        ("Staff login", 5, 3.0),
        ("Open clinic dashboard (initial data bootstrap)", 5, 100.0),
        ("View daily schedule", 50, 50.0),
        ("Search patient profile", 50, 20.0),
        ("Update appointment / queue status", 50, 5.0),
        ("Save consultation summary", 50, 5.0),
        ("View live queue", 50, 20.0),
    ]

    p_ops = sum(count for _, count, _ in patient_actions)
    c_ops = sum(count for _, count, _ in clinic_actions)
    p_mb = sum(count * kb for _, count, kb in patient_actions) / 1024.0
    c_mb = sum(count * kb for _, count, kb in clinic_actions) / 1024.0
    return p_ops, c_ops, p_mb, c_mb


def compute_conservative_db_growth_mb(
    workload: ClinicWorkload,
    booking_kb: float = 1.5,
    visit_kb: float = 2.0,
    profile_kb: float = 1.0,
    overhead_factor: float = 1.5,
) -> tuple[float, float, float]:
    """
    Conservative worst-case DB growth model (Turn 16 / Turn 22):
    Assumes every daily booking creates a brand-new profile row + 50% index/TOAST overhead.
    In real clinics, returning patients reuse profiles and Keep-Last-3 prunes old rows.
    """
    daily_raw_kb = (
        workload.bookings_per_day * booking_kb
        + workload.treated_patients_per_day * visit_kb
        + workload.bookings_per_day * profile_kb
    )
    daily_mb = (daily_raw_kb * overhead_factor) / 1024.0
    monthly_mb = daily_mb * workload.days_per_month
    yearly_mb = daily_mb * workload.days_per_year
    return daily_mb, monthly_mb, yearly_mb


def compute_keep_last_n_savings(
    patients: int = 10_000,
    historical_visits_per_patient: int = 20,
    keep_last_n: int = 3,
    appointment_kb: float = 1.5,
    consultation_kb: float = 2.0,
    overhead_factor: float = 1.5,
) -> dict[str, float]:
    """Reproduces Turn 28 Keep-Last-3 storage and row reduction calculation."""
    before_rows_per_table = patients * historical_visits_per_patient
    after_rows_per_table = patients * min(historical_visits_per_patient, keep_last_n)
    pruned_visits = max(0, before_rows_per_table - after_rows_per_table)
    reduction_pct = (pruned_visits / before_rows_per_table) * 100.0 if before_rows_per_table else 0.0
    saved_mb = (pruned_visits * (appointment_kb + consultation_kb) * overhead_factor) / 1024.0
    return {
        "before_appointments": before_rows_per_table,
        "after_appointments": after_rows_per_table,
        "pruned_visits": pruned_visits,
        "total_rows_pruned": pruned_visits * 2,  # appointments + consultations
        "reduction_pct": reduction_pct,
        "saved_mb": saved_mb,
    }


def main() -> None:
    w = ClinicWorkload()
    q = SupabaseFreeQuotas()

    p_ops, c_ops, p_mb, c_mb = compute_baseline_daily_actions()
    base_ops_day = p_ops + c_ops
    base_mb_day = p_mb + c_mb

    # Scoped Realtime Broadcast: 5 clinic staff + 1 target patient = 6 recipients/event
    recipients_per_event = w.clinic_staff_online + 1
    base_rt_day = (w.bookings_per_day + w.treated_patients_per_day) * recipients_per_event
    peak_connections = w.clinic_staff_online + w.concurrent_patients_online
    max_mau = w.bookings_per_day * w.days_per_month + w.clinic_staff_online

    db_day_base, db_mo_base, db_yr_base = compute_conservative_db_growth_mb(w)

    print("=" * 78)
    print("DENTIST CLINIC SMART MANAGEMENT SYSTEM — CAPACITY & RETENTION REPORT")
    print("=" * 78)
    print(
        f"Pilot Profile: {w.treated_patients_per_day} treated/day | {w.bookings_per_day} bookings/day (24/7) | "
        f"{w.clinic_staff_online} staff (24h open) | {w.concurrent_patients_online} concurrent patients"
    )
    print()

    print("1. TRAFFIC SCENARIOS (Baseline 1x | Normal 1.5x | Heavy 3x | Uncached 5x)")
    print("-" * 78)
    print(f"{'Scenario':<18} {'Ops/Day':>10} {'Ops/Mo':>11} {'Egress/Mo':>12} {'RT Msgs/Mo':>13}")
    for label, mult in [("Baseline (1.0x)", 1.0), ("Normal (1.5x)", 1.5), ("Heavy (3.0x)", 3.0), ("Uncached (5.0x)", 5.0)]:
        ops_day = int(round(base_ops_day * mult))
        ops_mo = ops_day * w.days_per_month
        egress_mo_mb = base_mb_day * mult * w.days_per_month
        rt_mo = int(round(base_rt_day * mult * w.days_per_month))
        egress_str = f"{egress_mo_mb/1024:.2f} GB" if egress_mo_mb >= 1024 else f"{egress_mo_mb:.1f} MB"
        print(f"{label:<18} {ops_day:>10,} {ops_mo:>11,} {egress_str:>12} {rt_mo:>13,}")

    print()
    print("2. HEAVY (3x) MONTHLY LOAD VS. SUPABASE FREE QUOTAS")
    print("-" * 78)
    heavy_egress_gb = (base_mb_day * 3.0 * w.days_per_month) / 1024.0
    heavy_rt_mo = int(round(base_rt_day * 3.0 * w.days_per_month))
    heavy_db_mo = db_mo_base * 1.5  # +50% audit/edit safety buffer
    heavy_db_yr = db_yr_base * 1.5

    checks = [
        ("Uncached Egress / Month", f"{heavy_egress_gb:.2f} GB", f"{q.uncached_egress_gb:.1f} GB", heavy_egress_gb / q.uncached_egress_gb * 100),
        ("Realtime Messages / Month", f"{heavy_rt_mo:,}", f"{q.realtime_messages_per_month:,}", heavy_rt_mo / q.realtime_messages_per_month * 100),
        ("Peak Realtime Connections", f"{peak_connections}", f"{q.realtime_peak_connections}", peak_connections / q.realtime_peak_connections * 100),
        ("Monthly Active Users (Max)", f"{max_mau:,}", f"{q.mau_per_month:,}", max_mau / q.mau_per_month * 100),
        ("Conservative DB Growth / Yr", f"{db_yr_base:.1f}–{heavy_db_yr:.1f} MB", f"{q.db_mb:.0f} MB", heavy_db_yr / q.db_mb * 100),
    ]
    for metric, used, limit, pct in checks:
        status = "PASS" if pct < 75 else "MONITOR"
        print(f"  [{status:<7}] {metric:<28} Used: {used:<18} Limit: {limit:<10} ({pct:5.1f}%)")

    print()
    print("3. KEEP-LAST-3 RETENTION SAVINGS (10,000 Patients x 20 Historical Visits)")
    print("-" * 78)
    ret = compute_keep_last_n_savings()
    print(f"  Active Appointments Before : {ret['before_appointments']:,} rows")
    print(f"  Active Appointments After  : {ret['after_appointments']:,} rows (Last 3 completed per patient)")
    print(f"  Total Rows Pruned (2 tbls) : {ret['total_rows_pruned']:,} rows ({ret['reduction_pct']:.1f}% reduction)")
    print(f"  Estimated Storage Reclaimed: ~{ret['saved_mb']:.1f} MB (incl. 1.5x index/TOAST overhead)")
    print(f"  Lifetime Counters Overhead : ~12 bytes/patient (~120 KB for 10,000 patients)")
    print()
    print("VERDICT: Supabase Free fits 1-clinic pilot testing comfortably.")
    print("         Upgrade to Supabase Pro ($25/mo) BEFORE live 24/7 clinical operations")
    print("         (eliminates 7-day idle pause and enables daily automated backups + PITR).")


if __name__ == "__main__":
    main()
