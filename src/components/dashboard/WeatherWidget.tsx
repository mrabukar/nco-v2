import { CloudRain, Sun, Cloud, CloudLightning, Thermometer, Droplets } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { WeatherStation } from "@/types";

const conditionIcon = (condition: string) => {
  if (condition.includes("Thunder")) return CloudLightning;
  if (condition.includes("Rain") || condition.includes("Flood")) return CloudRain;
  if (condition.includes("Cloud") || condition.includes("Overcast")) return Cloud;
  return Sun;
};

const riskConfig = {
  low: { label: "Low Risk", class: "bg-chart-2/15 text-chart-2 border-chart-2/30" },
  medium: { label: "Medium Risk", class: "bg-chart-3/15 text-chart-3 border-chart-3/30" },
  high: { label: "High Risk", class: "bg-destructive/15 text-destructive border-destructive/30" },
};

interface WeatherWidgetProps {
  stations: WeatherStation[];
}

export function WeatherWidget({ stations }: WeatherWidgetProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border shrink-0">
        <CloudRain className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold">Weather Stations</span>
      </div>
      <div className="flex-1 overflow-auto divide-y divide-border/50">
        {stations.map((station) => {
          const Icon = conditionIcon(station.condition);
          const risk = riskConfig[station.risk];
          return (
            <div key={station.id} className="px-4 py-2.5 flex items-center gap-3">
              <Icon className="w-5 h-5 text-primary/80 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground">{station.location}</p>
                <p className="text-[11px] text-muted-foreground">{station.condition}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1">
                  <Thermometer className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">{station.temperature}°C</span>
                </div>
                {station.rainfall > 0 && (
                  <div className="flex items-center gap-1">
                    <Droplets className="w-3 h-3 text-primary" />
                    <span className="text-[11px] text-primary">{station.rainfall}mm</span>
                  </div>
                )}
                <Badge variant="outline" className={cn("text-[10px] py-0 px-1.5", risk.class)}>
                  {risk.label}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
