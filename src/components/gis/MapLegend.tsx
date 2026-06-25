export function MapLegend() {
  const items = [
    { color: "#ef4444", label: "Critical Incident" },
    { color: "#f59e0b", label: "High Severity" },
    { color: "#8b5cf6", label: "Medium Severity" },
    { color: "#64748b", label: "Low Severity" },
    { color: "#06b6d4", label: "CCTV Camera" },
    { color: "#22c55e", label: "Traffic Signal" },
  ];

  return (
    <div className="bg-card/90 backdrop-blur-sm border border-border rounded-md p-3 pointer-events-auto">
      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Legend</p>
      <div className="space-y-1.5">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color, boxShadow: `0 0 4px ${item.color}` }}
            />
            <span className="text-[11px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
