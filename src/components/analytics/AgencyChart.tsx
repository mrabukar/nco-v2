"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

interface TipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}
import { agencyStatuses } from "@/lib/mock-data";

const AGENCY_COLORS: Record<string, string> = {
  PDRM:  "#0080d4",
  JKR:   "#1a8a50",
  PLUS:  "#c47a00",
  JPS:   "#0891b2",
  BOMBA: "#e0321e",
  AABAR: "#7c3aed",
};

function CustomTooltip({ active, payload, label }: TipProps) {
  if (!active || !payload?.length) return null;
  const agency = agencyStatuses.find((a) => a.abbreviation === label);
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2.5 shadow-lg text-[11px] min-w-40">
      <p className="font-bold text-foreground mb-1.5">{agency?.name ?? label}</p>
      <div className="flex items-center justify-between gap-3">
        <span className="text-muted-foreground">Active incidents</span>
        <span className="font-bold text-foreground">{payload[0].value}</span>
      </div>
      <div className="flex items-center justify-between gap-3 mt-1">
        <span className="text-muted-foreground">Units deployed</span>
        <span className="font-bold text-foreground">{agency?.units}</span>
      </div>
    </div>
  );
}

export function AgencyChart() {
  const data = agencyStatuses
    .filter((a) => a.status !== "offline")
    .map((a) => ({
      name:      a.abbreviation,
      incidents: a.activeIncidents,
      units:     a.units,
    }))
    .sort((a, b) => b.incidents - a.incidents);

  return (
    <div style={{ width: "100%", height: "100%", minHeight: 180 }}>
      <ResponsiveContainer width="100%" height="100%" minHeight={180}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0 0 0 / 6%)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#94a3b8" }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0 0 0 / 4%)" }} />
        <Bar dataKey="incidents" radius={[4, 4, 0, 0]} maxBarSize={40}>
          {data.map((entry) => (
            <Cell
              key={entry.name}
              fill={AGENCY_COLORS[entry.name] ?? "#94a3b8"}
            />
          ))}
        </Bar>
      </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
