"use client";

import { Layers } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { MapLayer } from "@/types";

interface LayerPanelProps {
  layers: MapLayer[];
  onToggle: (id: string) => void;
}

export function LayerPanel({ layers, onToggle }: LayerPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border shrink-0">
        <Layers className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold">Map Layers</span>
      </div>

      <div className="flex-1 overflow-auto py-2">
        {layers.map((layer) => (
          <button
            key={layer.id}
            onClick={() => onToggle(layer.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors text-left",
              !layer.visible && "opacity-50"
            )}
          >
            {/* Toggle indicator */}
            <div
              className={cn(
                "w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center transition-all",
                layer.visible ? "border-transparent" : "border-muted-foreground/50 bg-transparent"
              )}
              style={layer.visible ? { backgroundColor: layer.color, borderColor: layer.color } : {}}
            >
              {layer.visible && (
                <svg viewBox="0 0 8 8" className="w-2.5 h-2.5 fill-white">
                  <path d="M1 4l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              )}
            </div>

            {/* Color dot */}
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: layer.color }}
            />

            <span className="text-xs text-foreground flex-1">{layer.label}</span>

            {layer.count !== undefined && (
              <span className="text-[10px] text-muted-foreground font-mono tabular-nums">
                {layer.count.toLocaleString()}
              </span>
            )}
          </button>
        ))}
      </div>

      <Separator />
      <div className="px-4 py-2 shrink-0">
        <p className="text-[10px] text-muted-foreground">Click layer to toggle visibility</p>
      </div>
    </div>
  );
}
