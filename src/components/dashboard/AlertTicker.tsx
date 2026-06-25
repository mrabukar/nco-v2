"use client";

import { useRef } from "react";
import { AlertTriangle, Info, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AlertMessage } from "@/types";

interface AlertTickerProps {
  alerts: AlertMessage[];
}

export function AlertTicker({ alerts }: AlertTickerProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const severityStyles = {
    critical: "text-destructive",
    warning: "text-chart-3",
    info: "text-primary",
  };

  const severityIcon = {
    critical: AlertTriangle,
    warning: AlertTriangle,
    info: Info,
  };

  const tickerContent = [...alerts, ...alerts]; // duplicate for seamless loop

  return (
    <div className="flex items-stretch bg-command-surface border border-white/8 rounded-md overflow-hidden h-9">
      {/* Label pill — always dark so it reads on both themes */}
      <div className="flex items-center gap-1.5 px-3 bg-destructive/20 border-r border-white/8 shrink-0">
        <Radio className="w-3 h-3 text-destructive animate-pulse" />
        <span className="text-[10px] font-bold text-destructive uppercase tracking-widest whitespace-nowrap">Live Alerts</span>
      </div>

      {/* Scrolling ticker */}
      <div className="flex-1 overflow-hidden relative">
        <div
          ref={trackRef}
          className="flex items-center h-full animate-ticker whitespace-nowrap"
          style={{ animationDuration: `${alerts.length * 8}s` }}
        >
          {tickerContent.map((alert, i) => {
            const Icon = severityIcon[alert.severity];
            return (
              <span key={`${alert.id}-${i}`} className="inline-flex items-center gap-1.5 px-6">
                <Icon className={cn("w-3 h-3 shrink-0", severityStyles[alert.severity])} />
                <span className="text-xs text-command-surface-foreground/90">
                  <span className={cn("font-semibold", severityStyles[alert.severity])}>
                    [{alert.timestamp}]
                  </span>{" "}
                  {alert.message}
                </span>
                <span className="text-command-surface-foreground/20 mx-2">•</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
