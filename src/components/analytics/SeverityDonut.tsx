"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface TipProps {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; payload?: { color?: string } }>;
}
import { incidents } from "@/lib/mock-data";

const SEVERITY_META = [
  { key: "critical", label: "Critical", color: "#e0321e" },
  { key: "high",     label: "High",     color: "#c47a00" },
  { key: "medium",   label: "Medium",   color: "#7c3aed" },
  { key: "low",      label: "Low",      color: "#1a8a50" },
] as const;

function CustomTooltip({ active, payload }: TipProps) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-[11px]">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full" style={{ background: d.payload?.color }} />
        <span className="font-semibold text-foreground">{d.name}:</span>
        <span className="text-muted-foreground">{d.value}</span>
      </div>
    </div>
  );
}

export function SeverityDonut() {
  const total = incidents.length;

  const data = SEVERITY_META.map(({ key, label, color }) => ({
    name:  label,
    value: incidents.filter((i) => i.severity === key).length,
    color,
  })).filter((d) => d.value > 0);

  return (
    <div className="flex flex-col items-center h-full">
      <div className="relative flex-1 w-full" style={{ minHeight: 180 }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={3}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Centre label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-2xl font-extrabold text-foreground tabular-nums">{total}</p>
          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Total</p>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 w-full px-2">
        {data.map(({ name, value, color }) => (
          <div key={name} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-[10px] text-muted-foreground flex-1">{name}</span>
            <span className="text-[10px] font-bold tabular-nums text-foreground">{value}</span>
            <span className="text-[9px] text-muted-foreground/60">
              ({Math.round((value / total) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
