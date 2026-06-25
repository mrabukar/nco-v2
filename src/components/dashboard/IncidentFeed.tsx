import { AlertTriangle, Clock, MapPin, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Incident } from "@/types";

const severityConfig = {
  critical: { label: "CRITICAL", class: "bg-destructive/20 text-destructive border-destructive/40" },
  high: { label: "HIGH", class: "bg-chart-3/20 text-chart-3 border-chart-3/40" },
  medium: { label: "MEDIUM", class: "bg-chart-5/20 text-chart-5 border-chart-5/40" },
  low: { label: "LOW", class: "bg-muted text-muted-foreground border-border" },
};

const statusConfig = {
  new: { label: "New", dot: "bg-destructive animate-pulse" },
  acknowledged: { label: "Acknowledged", dot: "bg-chart-3" },
  assigned: { label: "Assigned", dot: "bg-primary" },
  resolved: { label: "Resolved", dot: "bg-chart-2" },
};

interface IncidentFeedProps {
  incidents: Incident[];
}

export function IncidentFeed({ incidents }: IncidentFeedProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <span className="text-sm font-semibold">Active Incidents</span>
        </div>
        <Badge variant="destructive" className="text-[10px]">
          {incidents.filter((i) => i.status !== "resolved").length} active
        </Badge>
      </div>

      <ScrollArea className="flex-1">
        <div className="divide-y divide-border/50">
          {incidents.map((incident) => {
            const sev = severityConfig[incident.severity];
            const stat = statusConfig[incident.status];
            return (
              <div
                key={incident.id}
                className={cn(
                  "px-4 py-3 hover:bg-muted/30 transition-colors cursor-pointer",
                  incident.status === "resolved" && "opacity-50"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", stat.dot)} />
                      <span className="text-[11px] font-mono text-muted-foreground">{incident.id}</span>
                      <Badge
                        variant="outline"
                        className={cn("text-[10px] py-0 px-1.5 font-bold tracking-wide", sev.class)}
                      >
                        {sev.label}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground leading-tight">{incident.type}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-muted-foreground shrink-0" />
                      <span className="text-[11px] text-muted-foreground truncate">{incident.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[11px] text-muted-foreground">{incident.timestamp}</span>
                  </div>
                  {incident.agency && (
                    <div className="flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">{incident.agency}</span>
                    </div>
                  )}
                  <span className="text-[11px] text-muted-foreground ml-auto">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
