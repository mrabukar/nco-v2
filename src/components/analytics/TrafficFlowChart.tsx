"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface TipProps {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; color?: string }>;
  label?: string;
}
import { trafficTrendData } from "@/lib/mock-data";

const C = {
  primary: "#0080d4",
  green:   "#1a8a50",
  amber:   "#c47a00",
  muted:   "#94a3b8",
} as const;

function CustomTooltip({ active, payload, label }: TipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2.5 shadow-lg text-[11px] min-w-[180px]">
      <p className="font-bold text-foreground mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
            <span className="text-muted-foreground">{p.name}</span>
          </div>
          <span className="font-semibold text-foreground tabular-nums">
            {p.name === "Volume"
              ? Number(p.value).toLocaleString()
              : p.name === "Speed"
              ? `${p.value} km/h`
              : `${p.value}%`}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TrafficFlowChart() {
  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={200}>
      <ComposedChart data={trafficTrendData} margin={{ top: 4, right: 20, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="congestionGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={C.amber}   stopOpacity={0.28} />
            <stop offset="95%" stopColor={C.amber}   stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={C.primary} stopOpacity={0.55} />
            <stop offset="95%" stopColor={C.primary} stopOpacity={0.15} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0 0 0 / 6%)" vertical={false} />

        <XAxis
          dataKey="time"
          tick={{ fontSize: 10, fill: C.muted }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          yAxisId="left"
          domain={[0, 100]}
          tick={{ fontSize: 10, fill: C.muted }}
          axisLine={false}
          tickLine={false}
          width={30}
          tickFormatter={(v) => `${v}`}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          domain={[0, 80000]}
          tick={{ fontSize: 10, fill: C.muted }}
          axisLine={false}
          tickLine={false}
          width={44}
          tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
        />

        <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0 0 0 / 4%)" }} />

        <Legend
          wrapperStyle={{ fontSize: "10px", paddingTop: "12px" }}
          formatter={(value) => (
            <span style={{ color: C.muted, fontWeight: 600 }}>{value}</span>
          )}
        />

        <Bar
          yAxisId="right"
          dataKey="volume"
          name="Volume"
          fill={`url(#volumeGrad)`}
          radius={[3, 3, 0, 0]}
        />
        <Area
          yAxisId="left"
          dataKey="congestionIndex"
          name="Congestion %"
          stroke={C.amber}
          fill="url(#congestionGrad)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: C.amber, strokeWidth: 0 }}
        />
        <Line
          yAxisId="left"
          dataKey="speed"
          name="Speed"
          stroke={C.green}
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 4, fill: C.green, strokeWidth: 0 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
