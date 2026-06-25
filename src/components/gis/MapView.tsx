/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import type { MapLayer, Incident } from "@/types";

interface MapViewProps {
  layers: MapLayer[];
  incidents: Incident[];
  center?: [number, number];
  zoom?: number;
}

const MALAYSIA_CENTER: [number, number] = [4.0, 109.5];
const MALAYSIA_ZOOM = 6;
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

const severityColors: Record<string, string> = {
  critical: "#ef4444",
  high:     "#f59e0b",
  medium:   "#8b5cf6",
  low:      "#64748b",
};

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

// ─── Google Maps ──────────────────────────────────────────────────────────────
function GoogleMapImpl({
  layers,
  incidents,
  center = MALAYSIA_CENTER,
  zoom = MALAYSIA_ZOOM,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef       = useRef<any>(null);
  const markersRef   = useRef<any[]>([]);
  const [ready,  setReady]  = useState(false);
  const [isDark, setIsDark] = useState(true);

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

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const gmaps = (window as any).google.maps;

    markersRef.current.forEach((m) => { m.map = null; });
    markersRef.current = [];

    const incidentLayer = layers.find((l) => l.id === "incidents");
    if (!incidentLayer?.visible) return;

    incidents.forEach((incident) => {
      const color = severityColors[incident.severity] ?? "#64748b";

      const dot = document.createElement("div");
      dot.style.cssText = `width:14px;height:14px;background:${color};border:2px solid rgba(255,255,255,0.7);border-radius:50%`;

      const marker = new gmaps.marker.AdvancedMarkerElement({
        position: { lat: incident.lat, lng: incident.lng },
        map: mapRef.current,
        content: dot,
      });

      const popup = new gmaps.InfoWindow({
        content: `
          <div style="font-family:system-ui,sans-serif;font-size:12px;min-width:160px;line-height:1.6">
            <strong style="color:${color}">${incident.type}</strong><br/>
            <span>${incident.location}</span><br/>
            <span style="opacity:0.6">${incident.id} · ${incident.timestamp}</span><br/>
            <span>Status: ${incident.status}</span>
          </div>`,
      });

      marker.addListener("click", () => popup.open({ map: mapRef.current, anchor: marker }));
      markersRef.current.push(marker);
    });
  }, [ready, layers, incidents]);

  return (
    <div className="relative w-full h-full isolate">
      {!ready && <LoadingSpinner />}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}

// ─── Leaflet fallback ─────────────────────────────────────────────────────────
const TILE_DARK  = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILE_LIGHT = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
const TILE_ATTR  = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

function LeafletMapImpl({
  layers,
  incidents,
  center = MALAYSIA_CENTER,
  zoom = MALAYSIA_ZOOM,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef       = useRef<any>(null);
  const markersRef   = useRef<any[]>([]);
  const tileLayerRef = useRef<any>(null);
  const [ready,  setReady]  = useState(false);
  const [isDark, setIsDark] = useState(true);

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
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      const incidentLayer = layers.find((l) => l.id === "incidents");
      if (!incidentLayer?.visible) return;

      incidents.forEach((incident) => {
        const color = severityColors[incident.severity] ?? "#64748b";
        const icon  = L.divIcon({
          className: "",
          html: `<div style="width:12px;height:12px;background:${color};border:2px solid rgba(255,255,255,0.7);border-radius:50%;box-shadow:0 0 6px ${color}"></div>`,
          iconSize:   [12, 12],
          iconAnchor: [6, 6],
        });
        const marker = L.marker([incident.lat, incident.lng], { icon })
          .addTo(mapRef.current)
          .bindPopup(`
            <div style="font-family:sans-serif;font-size:12px;min-width:160px">
              <strong style="color:${color}">${incident.type}</strong><br/>
              <span>${incident.location}</span><br/>
              <span style="opacity:0.6">${incident.id} · ${incident.timestamp}</span><br/>
              <span>Status: ${incident.status}</span>
            </div>`);
        markersRef.current.push(marker);
      });
    });
  }, [ready, layers, incidents]);

  return (
    <div className="relative w-full h-full isolate">
      {!ready && <LoadingSpinner />}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}

// ─── Public export — picks implementation based on API key presence ───────────
export function MapView(props: MapViewProps) {
  return API_KEY ? <GoogleMapImpl {...props} /> : <LeafletMapImpl {...props} />;
}
