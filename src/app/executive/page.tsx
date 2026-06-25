"use client";

import {
  AlertTriangle,
  Flame,
  TrendingUp,
  Gauge,
  ShieldCheck,
  Camera,
  Activity,
  CloudRain,
  Building2,
  Clock,
  User,
  Radio,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  incidents,
  agencyStatuses,
  weatherStations,
  kpiMetrics,
  alertMessages,
  currentShift,
} from "@/lib/mock-data";

// ── Derived values ──────────────────────────────────────────────────────────
const activeIncidents  = incidents.filter((i) => i.status !== "resolved");
const criticalCount    = activeIncidents.filter((i) => i.severity === "critical").length;
const highCount        = activeIncidents.filter((i) => i.severity === "high").length;
const resolvedToday    = incidents.filter((i) => i.status === "resolved").length;
const totalUnits       = agencyStatuses.reduce((s, a) => s + a.units, 0);

const kpi = (id: string) => kpiMetrics.find((k) => k.id === id);

const priorityIncidents = [...activeIncidents]
  .sort((a, b) => {
    const o: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };
    return o[a.severity] - o[b.severity];
  })
  .slice(0, 6);

// ── Sub-components ───────────────────────────────────────────────────────────

function TrendIcon({ trend }: { trend?: "up" | "down" | "stable" }) {
  if (trend === "up")     return <ArrowUp   className="w-3 h-3" />;
  if (trend === "down")   return <ArrowDown className="w-3 h-3" />;
  return <Minus className="w-3 h-3" />;
}

const SEV_CONFIG = {
  critical: { label: "Critical", dot: "bg-destructive",  text: "text-destructive"  },
  high:     { label: "High",     dot: "bg-chart-3",      text: "text-chart-3"      },
  medium:   { label: "Medium",   dot: "bg-chart-5",      text: "text-chart-5"      },
  low:      { label: "Low",      dot: "bg-chart-2",      text: "text-chart-2"      },
} as const;

const STATUS_CONFIG = {
  new:          { label: "New",          bg: "bg-destructive/10",  text: "text-destructive"  },
  acknowledged: { label: "Acknowledged", bg: "bg-chart-3/10",      text: "text-chart-3"      },
  assigned:     { label: "Assigned",     bg: "bg-primary/10",      text: "text-primary"      },
  resolved:     { label: "Resolved",     bg: "bg-chart-2/10",      text: "text-chart-2"      },
} as const;

const WEATHER_RISK = {
  high:   { dot: "bg-destructive", label: "High Risk" },
  medium: { dot: "bg-chart-3",     label: "Moderate"  },
  low:    { dot: "bg-chart-2",     label: "Low Risk"  },
} as const;

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ExecutivePage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full overflow-auto">

        {/* ── Briefing header ── */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Executive Briefing</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              National Traffic Management Centre — Situational Awareness Summary
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span className="font-semibold">{currentShift.date}</span>
              <span className="text-muted-foreground/50">·</span>
              <span>{currentShift.name} ({currentShift.start}–{currentShift.end})</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <User className="w-3.5 h-3.5" />
              <span>{currentShift.supervisorRank} {currentShift.supervisor}</span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
              <span className="text-[10px] text-chart-2 font-semibold">LIVE · Last updated 10:58</span>
            </div>
          </div>
        </div>

        {/* ── Hero KPI strip ── */}
        <div className="grid grid-cols-4 gap-3">

          {/* Active Incidents */}
          <Card className="border-chart-3/20 bg-gradient-to-br from-chart-3/5 to-transparent p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-chart-3/10 border border-chart-3/20 flex items-center justify-center">
                <AlertTriangle className="w-4.5 h-4.5 text-chart-3" />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-chart-3 font-semibold">
                <TrendIcon trend="up" />{kpi("active-incidents")?.trendValue}
              </span>
            </div>
            <div>
              <p className="text-4xl font-black tabular-nums text-chart-3 leading-none">
                {activeIncidents.length}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5">
                Active Incidents
              </p>
              <div className="flex gap-3 mt-2">
                <span className="text-[10px] text-destructive font-semibold">
                  {criticalCount} Critical
                </span>
                <span className="text-[10px] text-chart-3 font-semibold">
                  {highCount} High
                </span>
                <span className="text-[10px] text-chart-2 font-semibold">
                  {resolvedToday} Resolved
                </span>
              </div>
            </div>
          </Card>

          {/* Congestion Index */}
          <Card className="border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
                <TrendingUp className="w-4.5 h-4.5 text-destructive" />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-destructive font-semibold">
                <TrendIcon trend="up" />{kpi("congestion-index")?.trendValue}
              </span>
            </div>
            <div>
              <p className="text-4xl font-black tabular-nums text-destructive leading-none">
                {String(kpi("congestion-index")?.value)}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5">
                Congestion Index
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Gauge className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">
                  Avg speed {kpi("avg-speed")?.value} km/h
                </span>
              </div>
            </div>
          </Card>

          {/* Units Deployed */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Radio className="w-4.5 h-4.5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-primary font-semibold">
                <TrendIcon trend="stable" />6 Agencies
              </span>
            </div>
            <div>
              <p className="text-4xl font-black tabular-nums text-primary leading-none">
                {totalUnits}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5">
                Units Deployed
              </p>
              <div className="flex gap-3 mt-2">
                {agencyStatuses.slice(0, 3).map((a) => (
                  <span key={a.id} className="text-[10px] text-muted-foreground font-semibold">
                    {a.abbreviation} <span className="text-foreground">{a.units}</span>
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* SLA / System Health */}
          <Card className="border-chart-2/20 bg-gradient-to-br from-chart-2/5 to-transparent p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-chart-2/10 border border-chart-2/20 flex items-center justify-center">
                <ShieldCheck className="w-4.5 h-4.5 text-chart-2" />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-chart-2 font-semibold">
                <TrendIcon trend="stable" />Above target
              </span>
            </div>
            <div>
              <p className="text-4xl font-black tabular-nums text-chart-2 leading-none">
                {String(kpi("sla-compliance")?.value)}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5">
                SLA Compliance
              </p>
              <div className="flex gap-3 mt-2">
                <span className="text-[10px] text-muted-foreground">
                  CCTV <span className="text-chart-2 font-semibold">95.8%</span>
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Feeds <span className="text-chart-2 font-semibold">{String(kpi("feed-health")?.value)}</span>
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* ── Main 3-column grid ── */}
        <div className="grid grid-cols-[1fr_260px_220px] gap-4 flex-1 min-h-0">

          {/* ── Priority Incidents ── */}
          <Card className="border-border/40 flex flex-col overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border shrink-0">
              <div className="w-7 h-7 rounded-md bg-destructive/10 border border-destructive/20 flex items-center justify-center">
                <Flame className="w-3.5 h-3.5 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-semibold">Priority Incidents</p>
                <p className="text-[10px] text-muted-foreground">
                  {criticalCount} critical · {highCount} high — active now
                </p>
              </div>
            </div>
            <div className="flex-1 overflow-auto">
              <table className="w-full text-[11px]">
                <thead className="sticky top-0 bg-muted/40 border-b border-border">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px] w-[72px]">ID</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">Location</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px] w-[72px]">Severity</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px] w-[90px]">Status</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px] w-[54px]">Agency</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground uppercase tracking-wider text-[10px] w-[44px]">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {priorityIncidents.map((inc, idx) => {
                    const sev    = SEV_CONFIG[inc.severity];
                    const status = STATUS_CONFIG[inc.status];
                    return (
                      <tr
                        key={inc.id}
                        className={cn(
                          "border-b border-border/50 transition-colors hover:bg-muted/20",
                          idx === 0 && inc.severity === "critical" && "bg-destructive/3"
                        )}
                      >
                        <td className="px-3 py-2.5 font-mono font-bold text-[10px] text-muted-foreground">
                          {inc.id}
                        </td>
                        <td className="px-3 py-2.5">
                          <p className="font-semibold text-foreground truncate max-w-[200px]">{inc.location}</p>
                          <p className="text-muted-foreground/70 text-[10px]">{inc.type}</p>
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", sev.dot,
                              inc.severity === "critical" && "animate-pulse"
                            )} />
                            <span className={cn("font-semibold", sev.text)}>{sev.label}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5">
                          <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-semibold", status.bg, status.text)}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 font-semibold text-foreground">{inc.agency ?? "—"}</td>
                        <td className="px-3 py-2.5 text-muted-foreground tabular-nums">{inc.timestamp}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* ── Agency Status ── */}
          <Card className="border-border/40 flex flex-col overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border shrink-0">
              <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Building2 className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">Agency Response</p>
                <p className="text-[10px] text-muted-foreground">{totalUnits} units across 6 agencies</p>
              </div>
            </div>
            <div className="flex-1 p-3 flex flex-col gap-2 overflow-auto">
              {agencyStatuses.map((agency) => (
                <div key={agency.id} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-muted/30 transition-colors">
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-[9px] font-black text-white"
                    style={{ background: agency.color }}
                  >
                    {agency.abbreviation.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-foreground truncate">{agency.abbreviation}</p>
                    <p className="text-[9px] text-muted-foreground truncate">{agency.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5 shrink-0">
                    <span className="text-[11px] font-bold tabular-nums text-foreground">{agency.units} units</span>
                    <span className={cn(
                      "text-[10px] font-semibold tabular-nums",
                      agency.activeIncidents > 0 ? "text-chart-3" : "text-chart-2"
                    )}>
                      {agency.activeIncidents} active
                    </span>
                  </div>
                  <div className={cn(
                    "w-2 h-2 rounded-full shrink-0",
                    agency.status === "active"  ? "bg-chart-2 animate-pulse" :
                    agency.status === "standby" ? "bg-chart-3" : "bg-muted-foreground/30"
                  )} />
                </div>
              ))}
            </div>
          </Card>

          {/* ── System Health + Weather ── */}
          <div className="flex flex-col gap-4 min-h-0">

            {/* System Health */}
            <Card className="border-border/40">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <div className="w-7 h-7 rounded-md bg-chart-2/10 border border-chart-2/20 flex items-center justify-center">
                  <Activity className="w-3.5 h-3.5 text-chart-2" />
                </div>
                <p className="text-sm font-semibold">System Health</p>
              </div>
              <div className="p-3 flex flex-col gap-2">
                {[
                  { label: "CCTV Uptime",  value: "95.8%",  sub: "1,245 / 1,300",   ok: true  },
                  { label: "Data Feeds",   value: "96%",    sub: "All critical up",  ok: true  },
                  { label: "ANPR Events",  value: "240K",   sub: "+12% vs yesterday", ok: true  },
                  { label: "Signal Faults",value: "18",     sub: "–3 resolved today", ok: false },
                ].map(({ label, value, sub, ok }) => (
                  <div key={label} className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md hover:bg-muted/20">
                    <div className="flex items-center gap-2">
                      <span className={cn("w-1.5 h-1.5 rounded-full", ok ? "bg-chart-2" : "bg-chart-3")} />
                      <span className="text-[11px] text-muted-foreground">{label}</span>
                    </div>
                    <div className="text-right">
                      <span className={cn("text-[11px] font-bold", ok ? "text-chart-2" : "text-chart-3")}>{value}</span>
                      <p className="text-[9px] text-muted-foreground/60">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Weather Risk */}
            <Card className="border-border/40 flex-1">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <CloudRain className="w-3.5 h-3.5 text-primary" />
                </div>
                <p className="text-sm font-semibold">Weather Risk</p>
              </div>
              <div className="p-3 flex flex-col gap-1.5">
                {weatherStations.map((ws) => {
                  const risk = WEATHER_RISK[ws.risk];
                  return (
                    <div key={ws.id} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-muted/20">
                      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", risk.dot)} />
                      <span className="text-[11px] text-foreground flex-1 truncate">{ws.location}</span>
                      <div className="text-right shrink-0">
                        <p className={cn("text-[10px] font-semibold", risk.dot === "bg-destructive" ? "text-destructive" : risk.dot === "bg-chart-3" ? "text-chart-3" : "text-chart-2")}>
                          {risk.label}
                        </p>
                        <p className="text-[9px] text-muted-foreground">{ws.condition}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

        </div>

        {/* ── Recent Alerts ── */}
        <Card className="border-border/40 shrink-0">
          <div className="flex items-center gap-2.5 px-4 py-2.5 border-b border-border">
            <div className="w-6 h-6 rounded-md bg-chart-3/10 border border-chart-3/20 flex items-center justify-center">
              <AlertTriangle className="w-3 h-3 text-chart-3" />
            </div>
            <p className="text-[12px] font-semibold">Recent Alerts</p>
          </div>
          <div className="flex gap-0 overflow-x-auto px-3 py-2.5 scrollbar-none">
            {alertMessages.map((alert) => (
              <div
                key={alert.id}
                className={cn(
                  "flex items-start gap-2 px-3 py-2 rounded-lg border shrink-0 mr-2 max-w-[320px]",
                  alert.severity === "critical" ? "bg-destructive/5 border-destructive/20" :
                  alert.severity === "warning"  ? "bg-chart-3/5 border-chart-3/20" :
                  "bg-primary/5 border-primary/15"
                )}
              >
                <span className={cn(
                  "w-1.5 h-1.5 rounded-full shrink-0 mt-1",
                  alert.severity === "critical" ? "bg-destructive animate-pulse" :
                  alert.severity === "warning"  ? "bg-chart-3" : "bg-primary"
                )} />
                <div>
                  <p className="text-[10px] text-foreground leading-tight">{alert.message}</p>
                  <p className="text-[9px] text-muted-foreground mt-0.5">{alert.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </AppShell>
  );
}
