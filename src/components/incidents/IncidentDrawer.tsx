"use client";

import { X, MapPin, Clock, User, Radio, Shield, Car, AlertTriangle, CheckCircle2, ChevronsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Incident } from "@/types";

interface IncidentDrawerProps {
  incident: Incident | null;
  onClose: () => void;
}

const severityConfig = {
  critical: {
    label:     "Critical",
    chipClass: "bg-destructive/12 text-destructive border-destructive/25",
    dot:       "bg-destructive",
    headerGrad:"from-destructive/10 via-destructive/4",
    timelineDot: "bg-destructive",
  },
  high: {
    label:     "High",
    chipClass: "bg-chart-3/12 text-chart-3 border-chart-3/25",
    dot:       "bg-chart-3",
    headerGrad:"from-chart-3/10 via-chart-3/4",
    timelineDot: "bg-chart-3",
  },
  medium: {
    label:     "Medium",
    chipClass: "bg-chart-5/12 text-chart-5 border-chart-5/25",
    dot:       "bg-chart-5",
    headerGrad:"from-chart-5/8 via-chart-5/3",
    timelineDot: "bg-chart-5",
  },
  low: {
    label:     "Low",
    chipClass: "bg-chart-2/12 text-chart-2 border-chart-2/25",
    dot:       "bg-chart-2",
    headerGrad:"from-chart-2/8 via-chart-2/3",
    timelineDot: "bg-chart-2",
  },
} as const;

const statusConfig = {
  new:          { label: "New",          chipClass: "bg-destructive/12 text-destructive border-destructive/25" },
  acknowledged: { label: "Acknowledged", chipClass: "bg-chart-3/12 text-chart-3 border-chart-3/25" },
  assigned:     { label: "Assigned",     chipClass: "bg-primary/12 text-primary border-primary/25" },
  resolved:     { label: "Resolved",     chipClass: "bg-chart-2/12 text-chart-2 border-chart-2/25" },
} as const;

export function IncidentDrawer({ incident, onClose }: IncidentDrawerProps) {
  if (!incident) return null;

  const sc = severityConfig[incident.severity];
  const st = statusConfig[incident.status];

  const detailItems = [
    { icon: Clock,  label: "Reported",      value: incident.timestamp },
    { icon: Shield, label: "Agency",        value: incident.agency ?? "—" },
    { icon: User,   label: "Reporter",      value: incident.reporter ?? "—" },
    { icon: Radio,  label: "Assigned Unit", value: incident.assignedUnit ?? "None" },
    ...(incident.affectedLanes
      ? [{ icon: AlertTriangle, label: "Affected Lanes", value: incident.affectedLanes }]
      : []),
    ...(incident.vehiclesInvolved != null
      ? [{ icon: Car, label: "Vehicles", value: `${incident.vehiclesInvolved} involved` }]
      : []),
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden rounded-xl border border-border/60 bg-card">

      {/* ── Header ── */}
      <div className={cn(
        "relative px-5 pt-4 pb-4 border-b border-border bg-gradient-to-br to-transparent",
        sc.headerGrad
      )}>
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-1.5 rounded-md hover:bg-foreground/8 text-muted-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 pr-10">
          <div className={cn("w-3 h-3 rounded-full mt-1 shrink-0 shadow-sm", sc.dot)} />
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{incident.id}</p>
            <p className="text-[15px] font-bold text-foreground mt-0.5 leading-snug">{incident.type}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 ml-6">
          <span className={cn("text-[10px] font-bold px-2.5 py-0.5 rounded-full border", sc.chipClass)}>
            {sc.label}
          </span>
          <span className={cn("text-[10px] font-bold px-2.5 py-0.5 rounded-full border", st.chipClass)}>
            {st.label}
          </span>
        </div>
      </div>

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto">

        {/* Location */}
        <div className="flex items-start gap-2.5 px-4 pt-4 pb-3">
          <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="text-[12px] font-semibold text-foreground leading-snug">{incident.location}</p>
            {incident.road && (
              <p className="text-[10px] text-muted-foreground mt-0.5">{incident.road}</p>
            )}
          </div>
        </div>

        {/* Description */}
        {incident.description && (
          <div className="mx-4 mb-4 bg-muted/50 rounded-lg px-3.5 py-3">
            <p className="text-[11px] text-muted-foreground leading-relaxed">{incident.description}</p>
          </div>
        )}

        {/* Details grid */}
        <div className="px-4 mb-5">
          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Details</p>
          <div className="grid grid-cols-2 gap-2">
            {detailItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-muted/40 rounded-lg px-3 py-2.5 flex items-start gap-2">
                <Icon className="w-3 h-3 text-muted-foreground mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="text-[11px] font-semibold text-foreground mt-0.5 leading-snug">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        {incident.timeline && incident.timeline.length > 0 && (
          <div className="px-4 pb-4">
            <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Timeline</p>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

              {incident.timeline.map((event, i) => (
                <div key={i} className="relative flex gap-4 mb-4 last:mb-0">
                  {/* Node */}
                  <div className={cn(
                    "relative z-10 w-3.5 h-3.5 rounded-full border-2 border-card shrink-0 mt-0.5",
                    i === 0 ? sc.timelineDot : "bg-border"
                  )} />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-[10px] font-bold tabular-nums text-foreground">{event.time}</span>
                      <span className="text-[10px] font-semibold text-muted-foreground truncate">{event.actor}</span>
                    </div>
                    <p className="text-[11px] text-foreground mt-0.5 leading-snug">{event.action}</p>
                    {event.note && (
                      <p className="text-[10px] text-muted-foreground/70 mt-0.5 italic">{event.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Action footer ── */}
      <div className="px-4 py-3 border-t border-border shrink-0">
        <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Quick Actions</p>
        <div className="grid grid-cols-3 gap-2">
          <button className="text-[10px] font-bold py-2 rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15 transition-colors">
            Assign Unit
          </button>
          <button className="text-[10px] font-bold py-2 rounded-lg bg-chart-2/10 text-chart-2 border border-chart-2/20 hover:bg-chart-2/15 transition-colors flex items-center justify-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Resolve
          </button>
          <button className="text-[10px] font-bold py-2 rounded-lg bg-destructive/8 text-destructive border border-destructive/20 hover:bg-destructive/12 transition-colors flex items-center justify-center gap-1">
            <ChevronsUp className="w-3 h-3" />
            Escalate
          </button>
        </div>
      </div>
    </div>
  );
}
