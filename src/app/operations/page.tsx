"use client";

import dynamic from "next/dynamic";
import { Users, MapPin, Navigation, ShieldCheck, Clock, UserCheck, Activity } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { UnitRoster } from "@/components/operations/UnitRoster";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { fieldUnits, currentShift, incidents } from "@/lib/mock-data";

const UnitMap = dynamic(
  () => import("@/components/operations/UnitMap").then((m) => m.UnitMap),
  { ssr: false }
);

const statCards = [
  {
    label: "Total Units",
    icon: Users,
    value: (u: typeof fieldUnits) => u.length,
    color: "text-foreground",
    iconBg: "bg-foreground/8",
    accent: "bg-foreground/20",
    border: "border-border/50",
  },
  {
    label: "On-Scene",
    icon: MapPin,
    value: (u: typeof fieldUnits) => u.filter((x) => x.status === "on-scene").length,
    color: "text-destructive",
    iconBg: "bg-destructive/10",
    accent: "bg-destructive",
    border: "border-destructive/20",
  },
  {
    label: "En-Route",
    icon: Navigation,
    value: (u: typeof fieldUnits) => u.filter((x) => x.status === "en-route").length,
    color: "text-chart-3",
    iconBg: "bg-chart-3/10",
    accent: "bg-chart-3",
    border: "border-chart-3/20",
  },
  {
    label: "Active",
    icon: ShieldCheck,
    value: (u: typeof fieldUnits) => u.filter((x) => x.status === "active").length,
    color: "text-chart-2",
    iconBg: "bg-chart-2/10",
    accent: "bg-chart-2",
    border: "border-chart-2/20",
  },
  {
    label: "Standby",
    icon: Clock,
    value: (u: typeof fieldUnits) => u.filter((x) => x.status === "standby").length,
    color: "text-primary",
    iconBg: "bg-primary/10",
    accent: "bg-primary",
    border: "border-primary/20",
  },
];

// Shift progress: 07:00–15:00, mock current time 10:13
const SHIFT_START_MIN = 7 * 60;
const SHIFT_END_MIN   = 15 * 60;
const MOCK_NOW_MIN    = 10 * 60 + 13;
const shiftProgress   = Math.round(((MOCK_NOW_MIN - SHIFT_START_MIN) / (SHIFT_END_MIN - SHIFT_START_MIN)) * 100);

export default function OperationsPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full">

        {/* ── Shift summary bar ─────────────────────────────────────────── */}
        <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-card px-5 py-4"
          style={{ boxShadow: "0 2px 20px oklch(0.50 0.22 215 / 8%)" }}>
          {/* subtle gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative flex items-center gap-6 flex-wrap">
            {/* Icon + shift name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/12 border border-primary/25 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground leading-none">{currentShift.name}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{currentShift.date}</p>
              </div>
            </div>

            <div className="w-px h-9 bg-border" />

            {/* Time window */}
            <div className="flex items-center gap-2 text-sm text-foreground font-semibold">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>{currentShift.start}</span>
              <span className="text-muted-foreground font-normal">–</span>
              <span>{currentShift.end}</span>
            </div>

            {/* Progress bar */}
            <div className="flex items-center gap-3 min-w-[160px]">
              <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${shiftProgress}%` }}
                />
              </div>
              <span className="text-[10px] font-semibold text-muted-foreground tabular-nums whitespace-nowrap">
                {shiftProgress}% elapsed
              </span>
            </div>

            <div className="w-px h-9 bg-border hidden lg:block" />

            {/* Supervisor */}
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>Supervisor:&nbsp;
                <span className="font-semibold text-foreground">{currentShift.supervisor}</span>
              </span>
            </div>

            {/* Live badge */}
            <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-chart-2/10 border border-chart-2/25 text-[10px] font-bold text-chart-2">
              <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
              Live Operations
            </div>
          </div>

          {/* Bottom progress stripe */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-border/50">
            <div
              className="h-full bg-primary/40 transition-all"
              style={{ width: `${shiftProgress}%` }}
            />
          </div>
        </div>

        {/* ── Quick stats ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-5 gap-3">
          {statCards.map(({ label, icon: Icon, value, color, iconBg, accent, border }) => (
            <Card
              key={label}
              className={cn("relative overflow-hidden border px-4 py-4 flex items-center gap-4", border)}
            >

              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
              <div>
                <p className={cn("text-3xl font-extrabold tabular-nums leading-none", color)}>
                  {value(fieldUnits)}
                </p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-1">
                  {label}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* ── Main panel: map + roster ──────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 flex-1 min-h-0">

          {/* Field unit map */}
          <Card
            className="xl:col-span-2 border-border/40 overflow-hidden"
            style={{ minHeight: "420px" }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-chart-2/12 border border-chart-2/25 flex items-center justify-center">
                  <Activity className="w-3.5 h-3.5 text-chart-2" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Field Unit Map</p>
                  <p className="text-[10px] text-muted-foreground">Live unit positions · Malaysia</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-semibold">
                {[
                  { label: "On-Scene", color: "bg-destructive",  text: "text-destructive"  },
                  { label: "En-Route", color: "bg-chart-3",      text: "text-chart-3"      },
                  { label: "Active",   color: "bg-chart-2",      text: "text-chart-2"      },
                  { label: "Standby",  color: "bg-primary",      text: "text-primary"      },
                ].map(({ label, color, text }) => (
                  <span key={label} className={cn("flex items-center gap-1.5", text)}>
                    <span className={cn("w-2 h-2 rounded-full shrink-0", color)} />
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <div className="h-[380px] xl:h-[calc(100%-52px)]">
              <UnitMap units={fieldUnits} incidents={incidents} />
            </div>
          </Card>

          {/* Unit roster */}
          <Card className="border-border/40 overflow-hidden" style={{ minHeight: "420px" }}>
            <UnitRoster units={fieldUnits} />
          </Card>
        </div>

      </div>
    </AppShell>
  );
}
