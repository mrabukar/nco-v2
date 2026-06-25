"use client";

import { useState } from "react";
import { AlertTriangle, Flame, TrendingUp, Radio, CheckCircle2, Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { incidents } from "@/lib/mock-data";
import { IncidentTable } from "@/components/incidents/IncidentTable";
import { IncidentDrawer } from "@/components/incidents/IncidentDrawer";

const statCards = [
  {
    label:   "Total Active",
    icon:    AlertTriangle,
    value:   (i: typeof incidents) => i.filter((x) => x.status !== "resolved").length,
    color:   "text-chart-3",
    iconBg:  "bg-chart-3/10",
    border:  "border-chart-3/20",
  },
  {
    label:   "Critical",
    icon:    Flame,
    value:   (i: typeof incidents) => i.filter((x) => x.severity === "critical").length,
    color:   "text-destructive",
    iconBg:  "bg-destructive/10",
    border:  "border-destructive/20",
  },
  {
    label:   "High Priority",
    icon:    TrendingUp,
    value:   (i: typeof incidents) => i.filter((x) => x.severity === "high").length,
    color:   "text-chart-3",
    iconBg:  "bg-chart-3/10",
    border:  "border-chart-3/20",
  },
  {
    label:   "Assigned",
    icon:    Radio,
    value:   (i: typeof incidents) => i.filter((x) => x.status === "assigned").length,
    color:   "text-primary",
    iconBg:  "bg-primary/10",
    border:  "border-primary/20",
  },
  {
    label:   "Resolved Today",
    icon:    CheckCircle2,
    value:   (i: typeof incidents) => i.filter((x) => x.status === "resolved").length,
    color:   "text-chart-2",
    iconBg:  "bg-chart-2/10",
    border:  "border-chart-2/20",
  },
];

export default function IncidentsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIncident = incidents.find((i) => i.id === selectedId) ?? null;

  function handleSelect(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full">

        {/* ── Page header ─────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Incidents</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Live incident tracking and response coordination · {incidents.length} total
            </p>
          </div>
          <button className="flex items-center gap-2 text-[11px] font-bold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm">
            <Plus className="w-3.5 h-3.5" />
            New Incident
          </button>
        </div>

        {/* ── Stats row ───────────────────────────────────────────────────── */}
        <div className="grid grid-cols-5 gap-3">
          {statCards.map(({ label, icon: Icon, value, color, iconBg, border }) => (
            <Card key={label} className={cn("border px-4 py-4 flex items-center gap-4", border)}>
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
              <div>
                <p className={cn("text-3xl font-extrabold tabular-nums leading-none", color)}>
                  {value(incidents)}
                </p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-1">
                  {label}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* ── Main panel ──────────────────────────────────────────────────── */}
        <div
          className={cn(
            "grid gap-4 flex-1 min-h-0 transition-[grid-template-columns] duration-300",
            selectedId ? "grid-cols-[1fr_400px]" : "grid-cols-1"
          )}
        >
          {/* Incident table card */}
          <Card className="border-border/40 overflow-hidden flex flex-col min-h-0">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-destructive/10 border border-destructive/20 flex items-center justify-center">
                  <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Active Incidents</p>
                  <p className="text-[10px] text-muted-foreground">
                    {incidents.filter((i) => i.status !== "resolved").length} active · {incidents.length} total · Updated 10:51
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 text-[10px] font-semibold text-chart-2">
                <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
                Live
              </span>
            </div>
            <IncidentTable
              incidents={incidents}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
          </Card>

          {/* Detail drawer */}
          {selectedId && (
            <div className="min-h-0">
              <IncidentDrawer incident={selectedIncident} onClose={() => setSelectedId(null)} />
            </div>
          )}
        </div>

      </div>
    </AppShell>
  );
}
