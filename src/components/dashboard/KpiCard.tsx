import {
  AlertTriangle,
  Flame,
  TrendingUp,
  TrendingDown,
  Minus,
  Gauge,
  Camera,
  TrafficCone,
  ScanLine,
  Activity,
  CloudRain,
  ShieldCheck,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { KpiMetric } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  AlertTriangle,
  Flame,
  TrendingUp,
  Gauge,
  Camera,
  TrafficCone,
  ScanLine,
  Activity,
  CloudRain,
  ShieldCheck,
};

const statusConfig = {
  normal: {
    accent: "oklch(0.55 0.14 165)",
    textClass: "text-chart-2",
    dotClass: "bg-chart-2",
    /* light: 22% — pops on white; dark: 14% — stays subtle on dark card */
    iconClass: "text-chart-2/[0.22] dark:text-chart-2/[0.14]",
  },
  warning: {
    accent: "oklch(0.70 0.18 50)",
    textClass: "text-chart-3",
    dotClass: "bg-chart-3",
    iconClass: "text-chart-3/[0.22] dark:text-chart-3/[0.14]",
  },
  critical: {
    accent: "oklch(0.57 0.22 15)",
    textClass: "text-destructive",
    dotClass: "bg-destructive",
    iconClass: "text-destructive/[0.22] dark:text-destructive/[0.14]",
  },
};

interface KpiCardProps {
  metric: KpiMetric;
}

export function KpiCard({ metric }: KpiCardProps) {
  const Icon = iconMap[metric.icon] ?? Activity;
  const cfg = statusConfig[metric.status];

  const TrendIcon =
    metric.trend === "up"
      ? TrendingUp
      : metric.trend === "down"
        ? TrendingDown
        : Minus;

  return (
    <div
      className="relative bg-card rounded-xl overflow-hidden"
      style={{ borderTop: `3px solid ${cfg.accent}` }}
    >
      {/* Ghost icon — colored by status, higher opacity in light mode */}
      <Icon
        className={cn(
          "absolute right-2 bottom-2 w-14 h-14 pointer-events-none",
          cfg.iconClass
        )}
        aria-hidden
      />

      <div className="p-4 pb-5">
        {/* Status dot + label */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", cfg.dotClass)} />
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground truncate">
            {metric.label}
          </p>
        </div>

        {/* Value — large */}
        <div className="flex items-end gap-1">
          <p className={cn("text-[2rem] font-black leading-none tabular-nums", cfg.textClass)}>
            {metric.value}
          </p>
          {metric.unit && (
            <span className="text-sm text-muted-foreground mb-0.5 ml-0.5 font-medium">
              {metric.unit}
            </span>
          )}
        </div>

        {/* Trend */}
        {metric.trendValue && (
          <div className="flex items-center gap-1 mt-3">
            <TrendIcon className="w-3 h-3 text-muted-foreground shrink-0" />
            <span className="text-[11px] text-muted-foreground truncate">
              {metric.trendValue}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
