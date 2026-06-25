"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  TrendingUp,
  AlertTriangle,
  Gauge,
  Camera,
  Activity,
  PieChart,
  AlignLeft,
  Building2,
  CalendarDays,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { incidents, trafficTrendData } from "@/lib/mock-data";
import { TrafficFlowChart } from "@/components/analytics/TrafficFlowChart";
import { SeverityDonut } from "@/components/analytics/SeverityDonut";
import { IncidentTypeBar } from "@/components/analytics/IncidentTypeBar";
import { AgencyChart } from "@/components/analytics/AgencyChart";

const peakCongestion = Math.max(...trafficTrendData.map((d) => d.congestionIndex));
const peakHour       = trafficTrendData.find((d) => d.congestionIndex === peakCongestion)?.time ?? "—";
const minSpeed       = Math.min(...trafficTrendData.map((d) => d.speed));
const resolvedCount  = incidents.filter((i) => i.status === "resolved").length;
const activeCount    = incidents.filter((i) => i.status !== "resolved").length;

const statCards = [
  {
    label:  "Active Incidents",
    value:  String(activeCount),
    sub:    `${resolvedCount} resolved today`,
    icon:   AlertTriangle,
    color:  "text-chart-3",
    iconBg: "bg-chart-3/10",
    border: "border-chart-3/20",
  },
  {
    label:  "Peak Congestion",
    value:  `${peakCongestion}%`,
    sub:    `Reached at ${peakHour}`,
    icon:   TrendingUp,
    color:  "text-destructive",
    iconBg: "bg-destructive/10",
    border: "border-destructive/20",
  },
  {
    label:  "Lowest Speed",
    value:  `${minSpeed} km/h`,
    sub:    "National highway avg",
    icon:   Gauge,
    color:  "text-chart-5",
    iconBg: "bg-chart-5/10",
    border: "border-chart-5/20",
  },
  {
    label:  "CCTV Online",
    value:  "1,245",
    sub:    "95.8% uptime",
    icon:   Camera,
    color:  "text-chart-2",
    iconBg: "bg-chart-2/10",
    border: "border-chart-2/20",
  },
];

function ChartCard({
  title,
  subtitle,
  icon: Icon,
  iconBg,
  iconColor,
  children,
  className,
}: {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("border-border/40 flex flex-col overflow-hidden", className)}>
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border shrink-0">
        <div className={cn("w-7 h-7 rounded-md border flex items-center justify-center shrink-0", iconBg)}>
          <Icon className={cn("w-3.5 h-3.5", iconColor)} />
        </div>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-[10px] text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="flex-1 p-4 min-h-0">{children}</div>
    </Card>
  );
}

const TODAY = new Date(2026, 5, 10); // 10 Jun 2026 (month is 0-indexed)

export default function AnalyticsPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(TODAY);
  const [calOpen, setCalOpen] = useState(false);

  const isToday   = selectedDate.toDateString() === TODAY.toDateString();
  const dateLabel = format(selectedDate, "EEE, d MMM yyyy");

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full">

        {/* ── Page header ── */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Analytics</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Traffic and incident performance · {isToday ? "Today" : dateLabel}
            </p>
          </div>

          {/* Date picker control */}
          <div className="flex items-center gap-2">
            <Popover open={calOpen} onOpenChange={setCalOpen}>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/60 border border-border hover:bg-muted transition-colors text-[11px] text-muted-foreground hover:text-foreground">
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span className="font-semibold">{dateLabel}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(d) => {
                    if (d) { setSelectedDate(d); setCalOpen(false); }
                  }}
                  disabled={(d) => d > TODAY}
                  defaultMonth={selectedDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {!isToday && (
              <button
                onClick={() => setSelectedDate(TODAY)}
                className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15 transition-colors"
              >
                Today
              </button>
            )}
          </div>
        </div>

        {/* ── Stat cards ── */}
        <div className="grid grid-cols-4 gap-3">
          {statCards.map(({ label, value, sub, icon: Icon, color, iconBg, border }) => (
            <Card key={label} className={cn("border px-4 py-4 flex items-center gap-4", border)}>
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shrink-0", iconBg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
              <div className="min-w-0">
                <p className={cn("text-2xl font-extrabold tabular-nums leading-none", color)}>{value}</p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-1">
                  {label}
                </p>
                <p className="text-[9px] text-muted-foreground/60 mt-0.5">{sub}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* ── Traffic flow chart (full width) ── */}
        <ChartCard
          title="Traffic Flow"
          subtitle="Volume · Congestion index · Avg speed — today 06:00 to 10:30"
          icon={Activity}
          iconBg="bg-primary/10 border-primary/20"
          iconColor="text-primary"
          className="flex-none"
        >
          <div style={{ height: 240 }}>
            <TrafficFlowChart />
          </div>
        </ChartCard>

        {/* ── Bottom 3-column charts ── */}
        <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">

          <ChartCard
            title="Severity Breakdown"
            subtitle={`${incidents.length} incidents today`}
            icon={PieChart}
            iconBg="bg-destructive/10 border-destructive/20"
            iconColor="text-destructive"
          >
            <SeverityDonut />
          </ChartCard>

          <ChartCard
            title="Incidents by Type"
            subtitle="Count per incident category"
            icon={AlignLeft}
            iconBg="bg-chart-5/10 border-chart-5/20"
            iconColor="text-chart-5"
          >
            <IncidentTypeBar />
          </ChartCard>

          <ChartCard
            title="Agency Response"
            subtitle="Active incidents handled per agency"
            icon={Building2}
            iconBg="bg-chart-2/10 border-chart-2/20"
            iconColor="text-chart-2"
          >
            <AgencyChart />
          </ChartCard>

        </div>

      </div>
    </AppShell>
  );
}
