"use client";

import { useState } from "react";
import { Search, ChevronRight, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Incident } from "@/types";
import { DataTable } from "@/components/ui/data-table";
import type { ColumnDef } from "@/components/ui/data-table";

interface IncidentTableProps {
  incidents: Incident[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const severityConfig = {
  critical: {
    label:       "Critical",
    chipClass:   "bg-destructive/12 text-destructive border-destructive/25",
    dot:         "bg-destructive",
    bar:         "bg-destructive",
    rowHover:    "hover:bg-destructive/4",
    rowSelected: "bg-destructive/8",
  },
  high: {
    label:       "High",
    chipClass:   "bg-chart-3/12 text-chart-3 border-chart-3/25",
    dot:         "bg-chart-3",
    bar:         "bg-chart-3",
    rowHover:    "hover:bg-chart-3/4",
    rowSelected: "bg-chart-3/8",
  },
  medium: {
    label:       "Medium",
    chipClass:   "bg-chart-5/12 text-chart-5 border-chart-5/25",
    dot:         "bg-chart-5",
    bar:         "bg-chart-5",
    rowHover:    "hover:bg-muted/40",
    rowSelected: "bg-chart-5/8",
  },
  low: {
    label:       "Low",
    chipClass:   "bg-chart-2/12 text-chart-2 border-chart-2/25",
    dot:         "bg-chart-2",
    bar:         "bg-chart-2",
    rowHover:    "hover:bg-muted/40",
    rowSelected: "bg-chart-2/8",
  },
} as const;

const statusConfig = {
  new:          { label: "New",          chipClass: "bg-destructive/12 text-destructive border-destructive/25" },
  acknowledged: { label: "Acknowledged", chipClass: "bg-chart-3/12 text-chart-3 border-chart-3/25" },
  assigned:     { label: "Assigned",     chipClass: "bg-primary/12 text-primary border-primary/25" },
  resolved:     { label: "Resolved",     chipClass: "bg-chart-2/12 text-chart-2 border-chart-2/25" },
} as const;

const SEVERITIES = ["all", "critical", "high", "medium", "low"] as const;
const STATUSES   = ["all", "new", "acknowledged", "assigned", "resolved"] as const;

type SeverityFilter = typeof SEVERITIES[number];
type StatusFilter   = typeof STATUSES[number];

export function IncidentTable({ incidents, selectedId, onSelect }: IncidentTableProps) {
  const [search,         setSearch]         = useState("");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const [statusFilter,   setStatusFilter]   = useState<StatusFilter>("all");

  const filtered = incidents.filter((inc) => {
    const q = search.toLowerCase();
    const matchSearch   = !q || inc.id.toLowerCase().includes(q) || inc.location.toLowerCase().includes(q) || inc.type.toLowerCase().includes(q);
    const matchSeverity = severityFilter === "all" || inc.severity === severityFilter;
    const matchStatus   = statusFilter   === "all" || inc.status   === statusFilter;
    return matchSearch && matchSeverity && matchStatus;
  });

  const columns: ColumnDef<Incident>[] = [
    {
      key: "indicator",
      header: "",
      width: "w-8",
      render: (inc) => {
        const sc = severityConfig[inc.severity];
        const isSelected = inc.id === selectedId;
        return (
          <div className="flex items-center gap-1.5">
            <div className={cn(
              "w-0.5 h-5 rounded-full shrink-0 transition-colors",
              isSelected ? sc.bar : "bg-transparent"
            )} />
            <span className={cn(
              "w-2 h-2 rounded-full shrink-0",
              sc.dot,
              (inc.severity === "critical" || inc.severity === "high") && inc.status !== "resolved"
                ? "animate-pulse"
                : ""
            )} />
          </div>
        );
      },
    },
    {
      key: "id",
      header: "ID",
      width: "w-20",
      render: (inc) => (
        <span className="text-[11px] font-bold text-foreground tabular-nums">{inc.id}</span>
      ),
    },
    {
      key: "location",
      header: "Location / Type",
      render: (inc) => (
        <div className="flex flex-col justify-center min-w-0">
          <span className="text-[11px] font-medium text-foreground truncate">{inc.location}</span>
          <span className="text-[10px] text-muted-foreground">{inc.type}</span>
        </div>
      ),
    },
    {
      key: "severity",
      header: "Severity",
      width: "w-24",
      render: (inc) => {
        const sc = severityConfig[inc.severity];
        return (
          <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", sc.chipClass)}>
            {sc.label}
          </span>
        );
      },
    },
    {
      key: "status",
      header: "Status",
      width: "w-28",
      render: (inc) => {
        const st = statusConfig[inc.status];
        return (
          <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded-full border", st.chipClass)}>
            {st.label}
          </span>
        );
      },
    },
    {
      key: "agency",
      header: "Agency",
      width: "w-20",
      render: (inc) => (
        <span className="text-[10px] text-muted-foreground truncate">{inc.agency ?? "—"}</span>
      ),
    },
    {
      key: "time",
      header: "Time",
      width: "w-14",
      render: (inc) => (
        <span className="text-[11px] tabular-nums text-muted-foreground">{inc.timestamp}</span>
      ),
    },
    {
      key: "arrow",
      header: "",
      width: "w-6",
      align: "right",
      render: (inc) => {
        const isSelected = inc.id === selectedId;
        return (
          <ChevronRight className={cn(
            "w-3.5 h-3.5 transition-all",
            isSelected
              ? "text-primary"
              : "text-muted-foreground/30 group-hover:text-muted-foreground"
          )} />
        );
      },
    },
  ];

  return (
    <div className="flex flex-col h-full">

      {/* Search + filter bar */}
      <div className="px-4 pt-3 pb-2.5 border-b border-border space-y-2.5 shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, location or type…"
            className="w-full pl-8 pr-3 py-2 text-[12px] bg-muted/50 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground/50"
          />
        </div>

        <div className="flex gap-1.5 flex-wrap items-center">
          {SEVERITIES.map((s) => (
            <button
              key={s}
              onClick={() => setSeverityFilter(s)}
              className={cn(
                "text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-colors",
                severityFilter === s
                  ? s === "all"
                    ? "bg-foreground/8 text-foreground border-foreground/20"
                    : severityConfig[s].chipClass
                  : "text-muted-foreground border-border hover:text-foreground hover:border-foreground/20"
              )}
            >
              {s === "all" ? "All Severity" : severityConfig[s].label}
            </button>
          ))}

          <div className="w-px h-4 bg-border mx-0.5" />

          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-colors",
                statusFilter === s
                  ? s === "all"
                    ? "bg-foreground/8 text-foreground border-foreground/20"
                    : statusConfig[s].chipClass
                  : "text-muted-foreground border-border hover:text-foreground hover:border-foreground/20"
              )}
            >
              {s === "all" ? "All Status" : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(inc) => inc.id}
        onRowClick={(inc) => onSelect(inc.id)}
        rowClassName={(inc) => {
          const sc = severityConfig[inc.severity];
          return inc.id === selectedId ? sc.rowSelected : sc.rowHover;
        }}
        emptyMessage="No incidents match your filters"
        emptyIcon={AlertTriangle}
        stickyHeader
        className="flex-1"
      />
    </div>
  );
}
