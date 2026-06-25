"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { LayerPanel } from "@/components/gis/LayerPanel";
import { MapLegend } from "@/components/gis/MapLegend";
import { IncidentFeed } from "@/components/dashboard/IncidentFeed";
import { Badge } from "@/components/ui/badge";
import { Layers, ListFilter } from "lucide-react";
import { mapLayers as initialLayers, incidents } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { MapLayer } from "@/types";

const MapView = dynamic(
  () => import("@/components/gis/MapView").then((m) => m.MapView),
  { ssr: false }
);

export default function GisDashboardPage() {
  const [layers, setLayers] = useState<MapLayer[]>(initialLayers);
  const [layerPanelOpen, setLayerPanelOpen] = useState(false);
  const [incidentPanelOpen, setIncidentPanelOpen] = useState(false);

  const toggleLayer = (id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  };

  const activeLayerCount = layers.filter((l) => l.visible).length;
  const activeIncidentCount = incidents.filter((i) => i.status !== "resolved").length;

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-56px)] overflow-hidden relative">

        {/* Mobile overlay for layer panel */}
        {layerPanelOpen && (
          <div
            className="absolute inset-0 bg-black/30 z-9 lg:hidden"
            onClick={() => setLayerPanelOpen(false)}
          />
        )}

        {/* Mobile overlay for incident panel */}
        {incidentPanelOpen && (
          <div
            className="absolute inset-0 bg-black/30 z-9 xl:hidden"
            onClick={() => setIncidentPanelOpen(false)}
          />
        )}

        {/* Layer panel — sidebar on lg+, slide-over on mobile */}
        <aside
          className={cn(
            "absolute lg:relative inset-y-0 left-0 w-52 z-10",
            "bg-card border-r border-border flex flex-col",
            "transition-transform duration-300 ease-in-out",
            "lg:translate-x-0",
            layerPanelOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
        >
          <LayerPanel layers={layers} onToggle={toggleLayer} />
        </aside>

        {/* Map */}
        <div className="flex-1 relative overflow-hidden">

          {/* Floating toolbar — desktop */}
          <div className="absolute top-3 left-3 right-3 z-500 hidden lg:flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              <div className="bg-card/90 backdrop-blur-sm border border-border rounded-md px-3 py-1.5 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs text-foreground font-medium">GIS Dashboard</span>
                <Badge variant="secondary" className="text-[10px] py-0 px-1.5">
                  {activeLayerCount} layers active
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 pointer-events-auto">
              <MapLegend />
            </div>
          </div>

          {/* Floating toolbar — mobile */}
          <div className="absolute top-3 left-3 right-3 z-500 flex lg:hidden items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                onClick={() => setLayerPanelOpen((v) => !v)}
                className="bg-card/90 backdrop-blur-sm border border-border rounded-md p-2 flex items-center gap-1.5"
              >
                <Layers className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium text-foreground">{activeLayerCount}</span>
              </button>
              <button
                onClick={() => setIncidentPanelOpen((v) => !v)}
                className="bg-card/90 backdrop-blur-sm border border-border rounded-md p-2 flex items-center gap-1.5"
              >
                <ListFilter className="w-4 h-4 text-destructive" />
                <span className="text-xs font-medium text-foreground">{activeIncidentCount}</span>
              </button>
            </div>
            <div className="pointer-events-auto">
              <MapLegend />
            </div>
          </div>

          {/* Status bar */}
          <div className="absolute bottom-3 left-3 z-500 pointer-events-none">
            <div className="bg-card/90 backdrop-blur-sm border border-border rounded-md px-3 py-1.5">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-[11px] text-chart-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
                  Live feed
                </span>
                <span className="text-muted-foreground/30">|</span>
                <span className="text-[11px] text-muted-foreground">
                  {activeIncidentCount} active incidents
                </span>
                <span className="hidden sm:inline text-muted-foreground/30">|</span>
                <span className="hidden sm:inline text-[11px] text-muted-foreground">Malaysia · WGS84</span>
              </div>
            </div>
          </div>

          <MapView layers={layers} incidents={incidents} />
        </div>

        {/* Incident feed — right sidebar on xl+, slide-over on mobile/tablet */}
        <aside
          className={cn(
            "absolute xl:relative inset-y-0 right-0 w-72 z-10",
            "bg-card border-l border-border flex flex-col",
            "transition-transform duration-300 ease-in-out",
            "xl:translate-x-0",
            incidentPanelOpen ? "translate-x-0" : "translate-x-full xl:translate-x-0"
          )}
        >
          <IncidentFeed incidents={incidents} />
        </aside>

      </div>
    </AppShell>
  );
}
