import { Shield, Users, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { AgencyStatus } from "@/types";

const statusConfig = {
  active: { label: "Active", dot: "bg-chart-2 animate-pulse" },
  standby: { label: "Standby", dot: "bg-chart-3" },
  offline: { label: "Offline", dot: "bg-muted-foreground" },
};

interface AgencyPanelProps {
  agencies: AgencyStatus[];
}

export function AgencyPanel({ agencies }: AgencyPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border shrink-0">
        <Shield className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold">Agency Coordination</span>
      </div>

      <div className="flex-1 overflow-auto divide-y divide-border/50">
        {agencies.map((agency) => {
          const stat = statusConfig[agency.status];
          return (
            <div key={agency.id} className="px-4 py-2.5 hover:bg-muted/20 transition-colors">
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold shrink-0"
                  style={{ backgroundColor: `${agency.color}22`, color: agency.color, border: `1px solid ${agency.color}44` }}
                >
                  {agency.abbreviation.slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-foreground">{agency.abbreviation}</span>
                    <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", stat.dot)} />
                    <span className="text-[10px] text-muted-foreground">{stat.label}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground/70 truncate">{agency.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-1.5 ml-8">
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">{agency.units} units</span>
                </div>
                {agency.activeIncidents > 0 && (
                  <div className="flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-chart-3" />
                    <span className="text-[11px] text-chart-3">{agency.activeIncidents} incidents</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
