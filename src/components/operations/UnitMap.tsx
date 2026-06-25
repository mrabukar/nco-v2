/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldUnit, Incident } from "@/types";

interface UnitMapProps {
  units: FieldUnit[];
  incidents: Incident[];
  center?: [number, number];
  zoom?: number;
}

const PENINSULA_CENTER: [number, number] = [3.8, 109.0];
const PENINSULA_ZOOM = 6;
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

const GOOGLE_DARK_STYLE = [
  { elementType: "geometry",            stylers: [{ color: "#1a2030" }] },
  { elementType: "labels.text.stroke",  stylers: [{ color: "#1a2030" }] },
  { elementType: "labels.text.fill",    stylers: [{ color: "#6b7280" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
  { featureType: "administrative.country",  elementType: "geometry.stroke",  stylers: [{ color: "#4b5563" }] },
  { featureType: "landscape",           elementType: "geometry",             stylers: [{ color: "#1e293b" }] },
  { featureType: "road",                elementType: "geometry",             stylers: [{ color: "#2d3748" }] },
  { featureType: "road.highway",        elementType: "geometry",             stylers: [{ color: "#374151" }] },
  { featureType: "road.highway",        elementType: "labels.text.fill",     stylers: [{ color: "#d1d5db" }] },
  { featureType: "water",               elementType: "geometry",             stylers: [{ color: "#0f172a" }] },
  { featureType: "water",               elementType: "labels.text.fill",     stylers: [{ color: "#374151" }] },
  { featureType: "poi",    stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

const statusColors: Record<string, string> = {
  "on-scene": "#ef4444",
  "en-route": "#f59e0b",
  "active":   "#22c55e",
  "standby":  "#3b82f6",
};

const statusLabels: Record<string, string> = {
  "on-scene": "On-Scene",
  "en-route": "En-Route",
  "active":   "Active",
  "standby":  "Standby",
};

function LoadingSpinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
      <div className="flex flex-col items-center gap-2">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-muted-foreground">Loading map…</p>
      </div>
    </div>
  );
}

function StatusLegend() {
  return (
    <div className="absolute bottom-3 left-3 z-400 bg-card/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2 flex flex-col gap-1.5">
      {Object.entries(statusColors).map(([status, color]) => (
        <div key={status} className="flex items-center gap-2">
          <div style={{ background: color }} className="w-2.5 h-2.5 rounded-full shrink-0" />
          <span className="text-[10px] font-medium text-foreground/80">{statusLabels[status]}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Google Maps ──────────────────────────────────────────────────────────────
function GoogleUnitMapImpl({
  units,
  incidents,
  center = PENINSULA_CENTER,
  zoom = PENINSULA_ZOOM,
}: UnitMapProps) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const mapRef         = useRef<any>(null);
  const unitMarkersRef = useRef<any[]>([]);
  const incMarkersRef  = useRef<any[]>([]);
  const [ready,  setReady]  = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let mounted = true;

    import("@googlemaps/js-api-loader").then(({ setOptions, importLibrary }) => {
      if (!(window as any).__gmapsOptionsSet) {
        setOptions({ key: API_KEY!, v: "weekly" });
        (window as any).__gmapsOptionsSet = true;
      }
      Promise.all([importLibrary("maps"), importLibrary("marker")]).then(() => {
        if (!mounted || !containerRef.current || mapRef.current) return;
        const gmaps = (window as any).google.maps;
        mapRef.current = new gmaps.Map(containerRef.current, {
          center:            { lat: center[0], lng: center[1] },
          zoom,
          styles:            isDark ? GOOGLE_DARK_STYLE : [],
          mapTypeControl:    false,
          streetViewControl: false,
          fullscreenControl: false,
        });
        setReady(true);
      });
    });

    return () => { mounted = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    mapRef.current.setOptions({ styles: isDark ? GOOGLE_DARK_STYLE : [] });
  }, [isDark, ready]);

  // Incident background dots
  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const gmaps = (window as any).google.maps;

    incMarkersRef.current.forEach((m) => { m.map = null; });
    incMarkersRef.current = [];

    incidents.forEach((inc) => {
      const dot = document.createElement("div");
      dot.style.cssText = "width:10px;height:10px;background:rgba(239,68,68,0.4);border:1px solid rgba(239,68,68,0.6);border-radius:50%";

      const marker = new gmaps.marker.AdvancedMarkerElement({
        position: { lat: inc.lat, lng: inc.lng },
        map: mapRef.current,
        content: dot,
      });
      incMarkersRef.current.push(marker);
    });
  }, [ready, incidents]);

  // Unit markers
  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const gmaps = (window as any).google.maps;

    unitMarkersRef.current.forEach((m) => { m.map = null; });
    unitMarkersRef.current = [];

    units.forEach((unit) => {
      const color = statusColors[unit.status] ?? "#64748b";
      const pulse = unit.status === "on-scene" || unit.status === "en-route";

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
        ${pulse ? `<circle cx="18" cy="18" r="17" fill="${color}" opacity="0.2"/>` : ""}
        <circle cx="18" cy="18" r="12" fill="${color}" stroke="white" stroke-width="2.5"/>
        <text x="18" y="22" text-anchor="middle" fill="white" font-size="7" font-weight="800" font-family="system-ui">${unit.agency}</text>
      </svg>`;

      const img = document.createElement("img");
      img.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
      img.width = 36;
      img.height = 36;

      const marker = new gmaps.marker.AdvancedMarkerElement({
        position: { lat: unit.lat, lng: unit.lng },
        map: mapRef.current,
        content: img,
      });

      const popup = new gmaps.InfoWindow({
        content: `
          <div style="font-family:system-ui,sans-serif;font-size:12px;min-width:180px;line-height:1.6">
            <div style="font-weight:700;font-size:13px;color:${color};margin-bottom:4px">${unit.callsign}</div>
            <div><b>Officer:</b> ${unit.officer}</div>
            <div><b>Agency:</b> ${unit.agency}</div>
            <div><b>Status:</b> <span style="color:${color};font-weight:600">${statusLabels[unit.status]}</span></div>
            <div><b>Since:</b> ${unit.since}</div>
            ${unit.incidentId ? `<div><b>Incident:</b> ${unit.incidentId}</div>` : ""}
          </div>`,
      });

      marker.addListener("click", () => popup.open({ map: mapRef.current, anchor: marker }));
      unitMarkersRef.current.push(marker);
    });
  }, [ready, units]);

  return (
    <div className="relative w-full h-full isolate">
      {!ready && <LoadingSpinner />}
      <div ref={containerRef} className="w-full h-full" />
      <StatusLegend />
    </div>
  );
}

// ─── Leaflet fallback ─────────────────────────────────────────────────────────
const TILE_DARK  = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILE_LIGHT = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
const TILE_ATTR  = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

function LeafletUnitMapImpl({
  units,
  incidents,
  center = PENINSULA_CENTER,
  zoom = PENINSULA_ZOOM,
}: UnitMapProps) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const mapRef         = useRef<any>(null);
  const unitMarkersRef = useRef<any[]>([]);
  const incMarkersRef  = useRef<any[]>([]);
  const tileLayerRef   = useRef<any>(null);
  const [ready,  setReady]  = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let mounted = true;

    import("leaflet").then((L) => {
      if (!mounted || !containerRef.current || mapRef.current) return;
      // @ts-expect-error — webpack mangles default icon URL resolution
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
      mapRef.current = L.map(containerRef.current!, { center, zoom, zoomControl: true, attributionControl: true });
      setReady(true);
    });

    return () => {
      mounted = false;
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!mapRef.current || !ready) return;
    import("leaflet").then((L) => {
      if (tileLayerRef.current) tileLayerRef.current.remove();
      tileLayerRef.current = L.tileLayer(isDark ? TILE_DARK : TILE_LIGHT, {
        attribution: TILE_ATTR, subdomains: "abcd", maxZoom: 20,
      }).addTo(mapRef.current);
    });
  }, [isDark, ready]);

  useEffect(() => {
    if (!mapRef.current || !ready) return;
    import("leaflet").then((L) => {
      incMarkersRef.current.forEach((m) => m.remove());
      incMarkersRef.current = [];
      incidents.forEach((inc) => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:8px;height:8px;background:rgba(239,68,68,0.35);border:1px solid rgba(239,68,68,0.6);border-radius:50%"></div>`,
          iconSize: [8, 8], iconAnchor: [4, 4],
        });
        incMarkersRef.current.push(L.marker([inc.lat, inc.lng], { icon }).addTo(mapRef.current));
      });
    });
  }, [ready, incidents]);

  useEffect(() => {
    if (!mapRef.current || !ready) return;
    import("leaflet").then((L) => {
      unitMarkersRef.current.forEach((m) => m.remove());
      unitMarkersRef.current = [];

      units.forEach((unit) => {
        const color = statusColors[unit.status] ?? "#64748b";
        const pulse = unit.status === "on-scene" || unit.status === "en-route";

        const icon = L.divIcon({
          className: "",
          html: `
            <div style="position:relative;width:28px;height:28px;">
              ${pulse ? `<div style="position:absolute;inset:-4px;border-radius:50%;background:${color};opacity:0.25;animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite"></div>` : ""}
              <div style="position:absolute;inset:0;width:28px;height:28px;background:${color};border:2.5px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:white;font-family:sans-serif">${unit.agency}</div>
            </div>`,
          iconSize: [28, 28], iconAnchor: [14, 14],
        });

        const popup = `
          <div style="font-family:system-ui,sans-serif;font-size:12px;min-width:180px;line-height:1.6">
            <div style="font-weight:700;font-size:13px;color:${color};margin-bottom:4px">${unit.callsign}</div>
            <div><b>Officer:</b> ${unit.officer}</div>
            <div><b>Agency:</b> ${unit.agency}</div>
            <div><b>Status:</b> <span style="color:${color};font-weight:600">${statusLabels[unit.status]}</span></div>
            <div><b>Since:</b> ${unit.since}</div>
            ${unit.incidentId ? `<div><b>Incident:</b> ${unit.incidentId}</div>` : ""}
          </div>`;

        unitMarkersRef.current.push(
          L.marker([unit.lat, unit.lng], { icon }).addTo(mapRef.current).bindPopup(popup)
        );
      });
    });
  }, [ready, units]);

  return (
    <div className="relative w-full h-full isolate">
      {!ready && <LoadingSpinner />}
      <div ref={containerRef} className="w-full h-full" />
      <StatusLegend />
    </div>
  );
}

// ─── Public export — picks implementation based on API key presence ───────────
export function UnitMap(props: UnitMapProps) {
  return API_KEY ? <GoogleUnitMapImpl {...props} /> : <LeafletUnitMapImpl {...props} />;
}
