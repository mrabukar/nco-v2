"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

interface TipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}
import { incidents } from "@/lib/mock-data";

const BAR_COLOR = "#0080d4";

function CustomTooltip({ active, payload, label }: TipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-[11px]">
      <p className="font-semibold text-foreground">{label}</p>
      <p className="text-muted-foreground mt-0.5">
        Count: <span className="font-bold text-foreground">{payload[0].value}</span>
      </p>
    </div>
  );
}

export function IncidentTypeBar() {
  const typeCounts = incidents.reduce<Record<string, number>>((acc, inc) => {
    acc[inc.type] = (acc[inc.type] ?? 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(typeCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);

  const max = Math.max(...data.map((d) => d.count));

  return (
    <div style={{ width: "100%", height: "100%", minHeight: 180 }}>
      <ResponsiveContainer width="100%" height="100%" minHeight={180}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        >
          <XAxis
            type="number"
            domain={[0, max + 1]}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <YAxis
            type="category"
            dataKey="type"
            width={115}
            tick={{ fontSize: 10, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0 0 0 / 4%)" }} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={16}>
            {data.map((_entry, i) => (
              <Cell
                key={i}
                fill={BAR_COLOR}
                fillOpacity={1 - (i / data.length) * 0.5}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
