"use client";

import { useState } from "react";
import { Radio, MapPin, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FieldUnit } from "@/types";

interface UnitRosterProps {
  units: FieldUnit[];
}

const statusConfig = {
  "on-scene": {
    label:     "On-Scene",
    chipClass: "bg-destructive/12 text-destructive border-destructive/25",
    barClass:  "bg-destructive",
    pulse:     true,
  },
  "en-route": {
    label:     "En-Route",
    chipClass: "bg-chart-3/12 text-chart-3 border-chart-3/25",
    barClass:  "bg-chart-3",
    pulse:     true,
  },
  "active": {
    label:     "Active",
    chipClass: "bg-chart-2/12 text-chart-2 border-chart-2/25",
    barClass:  "bg-chart-2",
    pulse:     false,
  },
  "standby": {
    label:     "Standby",
    chipClass: "bg-primary/12 text-primary border-primary/25",
    barClass:  "bg-primary",
    pulse:     false,
  },
} as const;

const statusOrder = ["on-scene", "en-route", "active", "standby"] as const;

const unitTypeLabels: Record<string, string> = {
  "patrol":           "Patrol",
  "rapid-response":   "Rapid Response",
  "road-maintenance": "Road Maintenance",
  "tow":              "Tow Truck",
  "flood-response":   "Flood Response",
  "fire-rescue":      "Fire & Rescue",
  "ambulance":        "Ambulance",
  "highway-patrol":   "Highway Patrol",
};

type FilterStatus = "all" | "on-scene" | "en-route" | "active" | "standby";

export function UnitRoster({ units }: UnitRosterProps) {
  const [filter, setFilter] = useState<FilterStatus>("all");

  const sorted = [...units].sort(
    (a, b) => statusOrder.indexOf(a.status as any) - statusOrder.indexOf(b.status as any)
  );
  const filtered = filter === "all" ? sorted : sorted.filter((u) => u.status === filter);

  const counts = Object.fromEntries(
    statusOrder.map((s) => [s, units.filter((u) => u.status === s).length])
  ) as Record<typeof statusOrder[number], number>;

  return (
    <div className="flex flex-col h-full">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-primary" />
          <p className="text-sm font-semibold">Field Units</p>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-primary/12 text-primary border border-primary/25 tabular-nums">
            {units.length}
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] font-semibold text-chart-2">
          <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
          Live
        </span>
      </div>

      {/* ── Filter chips ── */}
      <div className="flex gap-1.5 px-3 py-2.5 border-b border-border shrink-0 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-colors",
            filter === "all"
              ? "bg-foreground/8 text-foreground border-foreground/20"
              : "text-muted-foreground border-border hover:border-foreground/20 hover:text-foreground"
          )}
        >
          All ({units.length})
        </button>
        {statusOrder.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-colors",
              filter === s
                ? statusConfig[s].chipClass
                : "text-muted-foreground border-border hover:border-foreground/20 hover:text-foreground"
            )}
          >
            {statusConfig[s].label} ({counts[s]})
          </button>
        ))}
      </div>

      {/* ── Unit list ── */}
      <div className="flex-1 overflow-y-auto divide-y divide-border/50">
        {filtered.map((unit) => {
          const sc = statusConfig[unit.status];
          return (
            <div
              key={unit.id}
              className="relative pl-4 pr-4 py-3.5 hover:bg-muted/40 transition-colors group"
            >
              {/* Coloured left accent bar */}
              <div className={cn("absolute left-0 top-0 bottom-0 w-0.5 rounded-r-sm", sc.barClass)} />

              {/* Top row: callsign + agency + status */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  {/* Agency colour dot with optional pulse */}
                  <div className="relative shrink-0">
                    {sc.pulse && (
                      <span
                        className="absolute inset-0 rounded-full animate-ping opacity-60"
                        style={{ background: unit.agencyColor }}
                      />
                    )}
                    <span
                      className="relative block w-2 h-2 rounded-full"
                      style={{ background: unit.agencyColor }}
                    />
                  </div>

                  <span className="text-[12px] font-bold text-foreground tracking-wide">{unit.callsign}</span>

                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded border"
                    style={{
                      background: `${unit.agencyColor}18`,
                      color:       unit.agencyColor,
                      borderColor: `${unit.agencyColor}40`,
                    }}
                  >
                    {unit.agency}
                  </span>
                </div>

                <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border shrink-0", sc.chipClass)}>
                  {sc.label}
                </span>
              </div>

              {/* Unit type */}
              <p className="text-[10px] text-muted-foreground mb-2 ml-4">
                {unitTypeLabels[unit.unitType]}
              </p>

              {/* Meta grid */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 ml-4">
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <User className="w-3 h-3 shrink-0" />
                  <span className="truncate">{unit.officer}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span className="tabular-nums">Since {unit.since}</span>
                </div>
                {unit.incidentId && (
                  <div className="col-span-2 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-destructive shrink-0" />
                    <span className="text-[10px] font-bold text-destructive">{unit.incidentId}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
