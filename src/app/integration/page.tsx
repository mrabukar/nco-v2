"use client";

import {
  Wifi,
  AlertTriangle,
  Camera,
  ScanLine,
  Activity,
  CloudRain,
  Building2,
  Radio,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Clock,
  Database,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import type { ColumnDef } from "@/components/ui/data-table";
import { cn } from "@/lib/utils";
import {
  integrationFeeds,
  cctvZones,
  anprHighways,
  sensorCategories,
} from "@/lib/mock-data";
import type { IntegrationFeed } from "@/types";

// ── Derived totals ────────────────────────────────────────────────────────────
const healthyCount  = integrationFeeds.filter((f) => f.status === "healthy").length;
const degradedCount = integrationFeeds.filter((f) => f.status === "degraded").length;
const offlineCount  = integrationFeeds.filter((f) => f.status === "offline").length;
const avgUptime     = Math.round(integrationFeeds.reduce((s, f) => s + f.uptime, 0) / integrationFeeds.length * 10) / 10;
const avgLatency    = Math.round(
  integrationFeeds.filter((f) => f.status !== "offline").reduce((s, f) => s + f.latency, 0) /
  integrationFeeds.filter((f) => f.status !== "offline").length
);
const totalDataPts  = integrationFeeds.reduce((s, f) => s + f.dataPointsToday, 0);

const cctvTotal   = cctvZones.reduce((s, z) => s + z.total, 0);
const cctvOnline  = cctvZones.reduce((s, z) => s + z.online, 0);
const anprTotal   = anprHighways.reduce((s, a) => s + a.total, 0);
const anprActive  = anprHighways.reduce((s, a) => s + a.active, 0);
const sensorTotal = sensorCategories.reduce((s, c) => s + c.total, 0);
const sensorOnline= sensorCategories.reduce((s, c) => s + c.online, 0);

// ── Config maps ───────────────────────────────────────────────────────────────
const STATUS_CFG = {
  healthy:  { label: "Healthy",  dot: "bg-chart-2",     text: "text-chart-2",     bg: "bg-chart-2/10",     icon: CheckCircle2 },
  degraded: { label: "Degraded", dot: "bg-chart-3",     text: "text-chart-3",     bg: "bg-chart-3/10",     icon: AlertTriangle },
  offline:  { label: "Offline",  dot: "bg-destructive", text: "text-destructive", bg: "bg-destructive/10", icon: XCircle },
} as const;

const TYPE_CFG: Record<IntegrationFeed["type"], { label: string; color: string; bg: string; icon: React.ElementType }> = {
  "cctv":       { label: "CCTV",       color: "text-primary",      bg: "bg-primary/10",      icon: Camera     },
  "anpr":       { label: "ANPR",       color: "text-chart-5",      bg: "bg-chart-5/10",      icon: ScanLine   },
  "sensor":     { label: "Sensor",     color: "text-chart-2",      bg: "bg-chart-2/10",      icon: Activity   },
  "weather":    { label: "Weather",    color: "text-primary",      bg: "bg-primary/10",      icon: CloudRain  },
  "agency-api": { label: "Agency API", color: "text-chart-3",      bg: "bg-chart-3/10",      icon: Building2  },
  "traffic":    { label: "Traffic",    color: "text-destructive",  bg: "bg-destructive/10",  icon: TrendingUp },
};

function latencyColor(ms: number, offline: boolean) {
  if (offline) return "text-muted-foreground/40";
  if (ms < 100)  return "text-chart-2";
  if (ms < 300)  return "text-chart-3";
  return "text-destructive";
}

function fmtNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function SectionHeader({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  sub,
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border shrink-0">
      <div className={cn("w-7 h-7 rounded-md border flex items-center justify-center shrink-0", iconBg)}>
        <Icon className={cn("w-3.5 h-3.5", iconColor)} />
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-[10px] text-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}

// ── Feed table columns ────────────────────────────────────────────────────────

const SORTED_FEEDS = [...integrationFeeds].sort((a, b) => {
  const o = { offline: 0, degraded: 1, healthy: 2 } as const;
  return o[a.status] - o[b.status];
});

const feedColumns: ColumnDef<IntegrationFeed>[] = [
  {
    key: "status",
    header: "Status",
    width: "w-32.5",
    render: (feed) => {
      const st = STATUS_CFG[feed.status];
      const StatusIcon = st.icon;
      return (
        <div className="flex items-center gap-2">
          <StatusIcon className={cn("w-3.5 h-3.5 shrink-0", st.text)} />
          <span className={cn("font-semibold", st.text)}>{st.label}</span>
        </div>
      );
    },
  },
  {
    key: "name",
    header: "Feed Name",
    render: (feed) => (
      <div>
        <p className="font-semibold text-foreground">{feed.name}</p>
        {feed.region && <p className="text-[10px] text-muted-foreground/60">{feed.region}</p>}
      </div>
    ),
  },
  {
    key: "type",
    header: "Type",
    width: "w-27.5",
    render: (feed) => {
      const typ = TYPE_CFG[feed.type];
      const TypeIcon = typ.icon;
      return (
        <span className={cn("flex items-center gap-1.5 w-fit px-2 py-0.5 rounded-full text-[10px] font-semibold", typ.bg, typ.color)}>
          <TypeIcon className="w-3 h-3" />
          {typ.label}
        </span>
      );
    },
  },
  {
    key: "source",
    header: "Source",
    render: (feed) => <span className="text-muted-foreground">{feed.source}</span>,
  },
  {
    key: "latency",
    header: "Latency",
    align: "right",
    width: "w-20",
    render: (feed) => {
      const isOffline = feed.status === "offline";
      return (
        <span className={cn("font-mono font-bold tabular-nums", latencyColor(feed.latency, isOffline))}>
          {isOffline ? "—" : `${feed.latency} ms`}
        </span>
      );
    },
  },
  {
    key: "uptime",
    header: "Uptime",
    width: "w-35",
    render: (feed) => {
      const st = STATUS_CFG[feed.status];
      return (
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className={cn("h-full rounded-full", st.dot)} style={{ width: `${feed.uptime}%` }} />
          </div>
          <span className={cn("text-[10px] font-bold tabular-nums w-10 text-right", st.text)}>
            {feed.uptime}%
          </span>
        </div>
      );
    },
  },
  {
    key: "lastPing",
    header: "Last Ping",
    align: "right",
    width: "w-20",
    render: (feed) => {
      const isOffline = feed.status === "offline";
      return (
        <span className={cn("tabular-nums", isOffline ? "text-destructive font-semibold" : "text-muted-foreground")}>
          {feed.lastHeartbeat}
        </span>
      );
    },
  },
  {
    key: "today",
    header: "Today",
    align: "right",
    width: "w-20",
    render: (feed) => {
      const isOffline = feed.status === "offline";
      return isOffline
        ? <span className="text-muted-foreground/40">—</span>
        : <span className="font-semibold text-foreground tabular-nums">{fmtNumber(feed.dataPointsToday)}</span>;
    },
  },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function IntegrationPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full overflow-auto">

        {/* ── Page header ── */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Integration Health</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Data feed status · CCTV · ANPR · Sensors — real-time connectivity
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border",
              offlineCount > 0 || degradedCount > 0
                ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                : "bg-chart-2/10 text-chart-2 border-chart-2/20"
            )}>
              <span className={cn(
                "w-1.5 h-1.5 rounded-full animate-pulse",
                offlineCount > 0 ? "bg-destructive" : degradedCount > 0 ? "bg-chart-3" : "bg-chart-2"
              )} />
              {offlineCount > 0 ? "Degraded — Action Required" : degradedCount > 0 ? "Partial Degradation" : "All Systems Operational"}
            </span>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>Last scan 10:58</span>
            </div>
          </div>
        </div>

        {/* ── Stat cards ── */}
        <div className="grid grid-cols-4 gap-3">
          {[
            {
              label: "Total Feeds",
              value: String(integrationFeeds.length),
              sub: `${healthyCount} healthy · ${degradedCount} degraded · ${offlineCount} offline`,
              icon: Wifi,
              color: "text-primary",
              iconBg: "bg-primary/10",
              border: "border-primary/20",
            },
            {
              label: "Avg Uptime",
              value: `${avgUptime}%`,
              sub: "Across all active feeds",
              icon: CheckCircle2,
              color: avgUptime >= 96 ? "text-chart-2" : "text-chart-3",
              iconBg: avgUptime >= 96 ? "bg-chart-2/10" : "bg-chart-3/10",
              border: avgUptime >= 96 ? "border-chart-2/20" : "border-chart-3/20",
            },
            {
              label: "Avg Latency",
              value: `${avgLatency} ms`,
              sub: "Excluding offline feeds",
              icon: Activity,
              color: avgLatency < 150 ? "text-chart-2" : "text-chart-3",
              iconBg: avgLatency < 150 ? "bg-chart-2/10" : "bg-chart-3/10",
              border: avgLatency < 150 ? "border-chart-2/20" : "border-chart-3/20",
            },
            {
              label: "Data Points Today",
              value: fmtNumber(totalDataPts),
              sub: "Events ingested since 00:00",
              icon: Database,
              color: "text-chart-5",
              iconBg: "bg-chart-5/10",
              border: "border-chart-5/20",
            },
          ].map(({ label, value, sub, icon: Icon, color, iconBg, border }) => (
            <Card key={label} className={cn("border px-4 py-4 flex items-center gap-4", border)}>
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
              <div className="min-w-0">
                <p className={cn("text-2xl font-extrabold tabular-nums leading-none", color)}>{value}</p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-1">{label}</p>
                <p className="text-[9px] text-muted-foreground/60 mt-0.5">{sub}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* ── Feed table ── */}
        <Card className="border-border/40 flex flex-col overflow-hidden flex-none">
          <SectionHeader
            icon={Radio}
            iconBg="bg-primary/10 border-primary/20"
            iconColor="text-primary"
            title="Integration Feeds"
            sub={`${integrationFeeds.length} data sources · ${healthyCount} healthy · ${degradedCount} degraded · ${offlineCount} offline`}
          />
          <DataTable
            columns={feedColumns}
            data={SORTED_FEEDS}
            rowKey={(feed) => feed.id}
            rowClassName={(feed) =>
              feed.status === "offline" ? "bg-destructive/3 hover:bg-destructive/5" : "hover:bg-muted/20"
            }
          />
        </Card>

        {/* ── Bottom 3-col ── */}
        <div className="grid grid-cols-3 gap-4">

          {/* CCTV Zones */}
          <Card className="border-border/40 flex flex-col overflow-hidden">
            <SectionHeader
              icon={Camera}
              iconBg="bg-primary/10 border-primary/20"
              iconColor="text-primary"
              title="CCTV Coverage"
              sub={`${cctvOnline.toLocaleString()} / ${cctvTotal.toLocaleString()} cameras online`}
            />
            <div className="p-4 flex flex-col gap-3">
              {/* Overall bar */}
              <div className="px-1">
                <div className="flex justify-between text-[10px] mb-1.5">
                  <span className="text-muted-foreground">Overall uptime</span>
                  <span className="font-bold text-chart-2">{((cctvOnline / cctvTotal) * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-2 rounded-full" style={{ width: `${(cctvOnline / cctvTotal) * 100}%` }} />
                </div>
              </div>

              <div className="border-t border-border/50 pt-3 flex flex-col gap-2">
                {cctvZones.map((zone) => {
                  const pct = Math.round((zone.online / zone.total) * 100);
                  return (
                    <div key={zone.id} className="flex items-center gap-3">
                      <span className="text-[11px] text-foreground w-[110px] truncate">{zone.region}</span>
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", pct >= 97 ? "bg-chart-2" : pct >= 90 ? "bg-chart-3" : "bg-destructive")}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold tabular-nums text-foreground w-8 text-right">{pct}%</span>
                      {zone.offline > 0 && (
                        <span className="text-[10px] text-destructive font-semibold w-14 text-right">
                          {zone.offline} offline
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border/50 pt-2 grid grid-cols-3 gap-2">
                {[
                  { label: "Online",      value: cctvOnline,  color: "text-chart-2" },
                  { label: "Offline",     value: cctvZones.reduce((s, z) => s + z.offline, 0),     color: "text-destructive" },
                  { label: "Maintenance", value: cctvZones.reduce((s, z) => s + z.maintenance, 0), color: "text-muted-foreground" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="text-center">
                    <p className={cn("text-lg font-extrabold tabular-nums", color)}>{value}</p>
                    <p className="text-[9px] text-muted-foreground uppercase tracking-wide">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* ANPR Highways */}
          <Card className="border-border/40 flex flex-col overflow-hidden">
            <SectionHeader
              icon={ScanLine}
              iconBg="bg-chart-5/10 border-chart-5/20"
              iconColor="text-chart-5"
              title="ANPR Network"
              sub={`${anprActive} / ${anprTotal} points active · ${(240000).toLocaleString()} captures today`}
            />
            <div className="p-4 flex flex-col gap-3">
              {/* Overall bar */}
              <div className="px-1">
                <div className="flex justify-between text-[10px] mb-1.5">
                  <span className="text-muted-foreground">Network availability</span>
                  <span className="font-bold text-chart-5">{((anprActive / anprTotal) * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-5 rounded-full" style={{ width: `${(anprActive / anprTotal) * 100}%` }} />
                </div>
              </div>

              <div className="border-t border-border/50 pt-3 flex flex-col gap-0.5">
                {anprHighways.map((hw) => {
                  const pct = Math.round((hw.active / hw.total) * 100);
                  return (
                    <div key={hw.id} className="flex items-center gap-2 px-1 py-1.5 rounded-md hover:bg-muted/20">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-foreground truncate">{hw.highway}</p>
                        <p className="text-[9px] text-muted-foreground">{hw.operator}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] font-bold text-foreground tabular-nums">
                          {hw.active}<span className="text-muted-foreground font-normal">/{hw.total}</span>
                        </p>
                        <p className="text-[9px] text-chart-5">{fmtNumber(hw.capturesToday)} today</p>
                      </div>
                      <div className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        pct >= 97 ? "bg-chart-2" : pct >= 90 ? "bg-chart-3" : "bg-destructive"
                      )} />
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Sensor Categories */}
          <Card className="border-border/40 flex flex-col overflow-hidden">
            <SectionHeader
              icon={Activity}
              iconBg="bg-chart-2/10 border-chart-2/20"
              iconColor="text-chart-2"
              title="IoT Sensors"
              sub={`${sensorOnline.toLocaleString()} / ${sensorTotal.toLocaleString()} sensors online`}
            />
            <div className="p-4 flex flex-col gap-3">
              {/* Overall */}
              <div className="px-1">
                <div className="flex justify-between text-[10px] mb-1.5">
                  <span className="text-muted-foreground">Overall connectivity</span>
                  <span className="font-bold text-chart-2">{((sensorOnline / sensorTotal) * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-2 rounded-full" style={{ width: `${(sensorOnline / sensorTotal) * 100}%` }} />
                </div>
              </div>

              <div className="border-t border-border/50 pt-3 flex flex-col gap-2">
                {sensorCategories.map((cat) => {
                  const pct = Math.round((cat.online / cat.total) * 100);
                  const offline = cat.total - cat.online;
                  return (
                    <div key={cat.id} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] text-foreground truncate">{cat.label}</span>
                          <span className={cn(
                            "text-[10px] font-bold tabular-nums ml-2 shrink-0",
                            pct === 100 ? "text-chart-2" : pct >= 95 ? "text-chart-3" : "text-destructive"
                          )}>
                            {pct}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn("h-full rounded-full", pct === 100 ? "bg-chart-2" : pct >= 95 ? "bg-chart-3" : "bg-destructive")}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      {offline > 0 ? (
                        <span className="text-[10px] text-destructive font-semibold shrink-0 w-14 text-right">
                          {offline} offline
                        </span>
                      ) : (
                        <span className="text-[10px] text-chart-2 font-semibold shrink-0 w-14 text-right">
                          All up
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="border-t border-border/50 pt-2 flex justify-between px-1">
                <div className="text-center">
                  <p className="text-lg font-extrabold tabular-nums text-chart-2">{sensorOnline.toLocaleString()}</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-wide">Online</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-extrabold tabular-nums text-destructive">{(sensorTotal - sensorOnline).toLocaleString()}</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-wide">Offline</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-extrabold tabular-nums text-foreground">{sensorTotal.toLocaleString()}</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-wide">Total</p>
                </div>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </AppShell>
  );
}
