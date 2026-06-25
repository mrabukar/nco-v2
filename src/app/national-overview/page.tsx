"use client";

import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/AppShell";
import { AlertTicker } from "@/components/dashboard/AlertTicker";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { IncidentFeed } from "@/components/dashboard/IncidentFeed";
import { AgencyPanel } from "@/components/dashboard/AgencyPanel";
import { WeatherWidget } from "@/components/dashboard/WeatherWidget";
import {
  kpiMetrics,
  incidents,
  alertMessages,
  agencyStatuses,
  trafficTrendData,
  weatherStations,
  mapLayers,
} from "@/lib/mock-data";

const TrafficChart = dynamic(
  () => import("@/components/dashboard/TrafficChart").then((m) => m.TrafficChart),
  { ssr: false }
);

const MapView = dynamic(
  () => import("@/components/gis/MapView").then((m) => m.MapView),
  { ssr: false }
);

export default function NationalOverviewPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-5 p-5">

        {/* ── Alert ticker ── */}
        <AlertTicker alerts={alertMessages} />

        {/* ── KPI rows — 5 + 5 ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {kpiMetrics.slice(0, 5).map((m) => (
            <KpiCard key={m.id} metric={m} />
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {kpiMetrics.slice(5, 10).map((m) => (
            <KpiCard key={m.id} metric={m} />
          ))}
        </div>

        {/* ── Main section: Map left | Stacked panels right ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-5">

          {/* Map panel */}
          <div
            className="bg-card rounded-xl overflow-hidden border border-border/40"
            style={{ minHeight: "420px" }}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60">
              <div>
                <p className="text-sm font-bold tracking-tight">National Traffic Map</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Live incident overlay · Malaysia
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-chart-2/10 border border-chart-2/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
                  <span className="text-[11px] font-semibold text-chart-2">Live</span>
                </div>
              </div>
            </div>
            <div className="h-[360px] xl:h-[calc(100%-57px)]">
              <MapView layers={mapLayers} incidents={incidents} />
            </div>
          </div>

          {/* Right stacked panels */}
          <div className="flex flex-col gap-4">

            {/* Incident feed */}
            <div
              className="bg-card rounded-xl overflow-hidden border border-border/40 flex-1"
              style={{ minHeight: "260px" }}
            >
              <IncidentFeed incidents={incidents} />
            </div>

            {/* Agency + Weather — side by side */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="bg-card rounded-xl overflow-hidden border border-border/40"
                style={{ maxHeight: "220px" }}
              >
                <AgencyPanel agencies={agencyStatuses} />
              </div>
              <div
                className="bg-card rounded-xl overflow-hidden border border-border/40"
                style={{ maxHeight: "220px" }}
              >
                <WeatherWidget stations={weatherStations} />
              </div>
            </div>
          </div>
        </div>

        {/* ── Traffic chart — full width ── */}
        <div className="bg-card rounded-xl border border-border/40 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-bold tracking-tight">
                Traffic Volume & Congestion Index
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Today AM peak · 06:00 – 10:30
              </p>
            </div>
            <span className="text-[11px] text-muted-foreground hidden sm:block">
              Vehicles/hour vs Congestion %
            </span>
          </div>
          <div className="h-44">
            <TrafficChart data={trafficTrendData} />
          </div>
        </div>

      </div>
    </AppShell>
  );
}
