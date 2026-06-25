"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useTheme } from "@/components/layout/ThemeProvider";
import type { TrafficDataPoint } from "@/types";

interface TrafficChartProps {
  data: TrafficDataPoint[];
}

const darkColors = {
  grid: "oklch(1 0 0 / 6%)",
  axis: "oklch(0.6 0.01 235)",
  legendText: "oklch(0.6 0.01 235)",
  tooltipBg: "oklch(0.14 0.025 235)",
  tooltipBorder: "oklch(1 0 0 / 10%)",
  tooltipText: "oklch(0.96 0 0)",
  volume: "oklch(0.68 0.18 215)",
  congestion: "oklch(0.65 0.24 25)",
};

const lightColors = {
  grid: "oklch(0 0 0 / 8%)",
  axis: "oklch(0.48 0.015 235)",
  legendText: "oklch(0.48 0.015 235)",
  tooltipBg: "oklch(1 0 0)",
  tooltipBorder: "oklch(0 0 0 / 12%)",
  tooltipText: "oklch(0.12 0.02 235)",
  volume: "oklch(0.48 0.2 215)",
  congestion: "oklch(0.55 0.24 25)",
};

export function TrafficChart({ data }: TrafficChartProps) {
  const { theme } = useTheme();
  const c = theme === "dark" ? darkColors : lightColors;

  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={160}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradVolume" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={c.volume} stopOpacity={0.3} />
            <stop offset="95%" stopColor={c.volume} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradCongestion" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={c.congestion} stopOpacity={0.3} />
            <stop offset="95%" stopColor={c.congestion} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={c.grid} />
        <XAxis
          dataKey="time"
          tick={{ fontSize: 10, fill: c.axis }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: c.axis }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: c.tooltipBg,
            border: `1px solid ${c.tooltipBorder}`,
            borderRadius: "6px",
            fontSize: "11px",
            color: c.tooltipText,
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px", color: c.legendText, paddingTop: "8px" }}
        />
        <Area
          type="monotone"
          dataKey="volume"
          name="Traffic Volume"
          stroke={c.volume}
          strokeWidth={1.5}
          fill="url(#gradVolume)"
        />
        <Area
          type="monotone"
          dataKey="congestionIndex"
          name="Congestion Index %"
          stroke={c.congestion}
          strokeWidth={1.5}
          fill="url(#gradCongestion)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
