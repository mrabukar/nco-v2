export interface KpiMetric {
  id: string;
  label: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  status: "normal" | "warning" | "critical";
  icon: string;
  description?: string;
}

export interface IncidentEvent {
  time: string;
  actor: string;
  action: string;
  note?: string;
}

export interface Incident {
  id: string;
  type: string;
  location: string;
  road?: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "new" | "acknowledged" | "assigned" | "resolved";
  timestamp: string;
  agency?: string;
  lat: number;
  lng: number;
  description?: string;
  affectedLanes?: string;
  vehiclesInvolved?: number;
  reporter?: string;
  assignedUnit?: string;
  timeline?: IncidentEvent[];
}

export interface AlertMessage {
  id: string;
  message: string;
  severity: "info" | "warning" | "critical";
  timestamp: string;
}

export interface MapLayer {
  id: string;
  label: string;
  color: string;
  visible: boolean;
  count?: number;
  icon?: string;
}

export interface AgencyStatus {
  id: string;
  name: string;
  abbreviation: string;
  status: "active" | "standby" | "offline";
  units: number;
  activeIncidents: number;
  color: string;
}

export interface TrafficDataPoint {
  time: string;
  volume: number;
  speed: number;
  congestionIndex: number;
}

export interface WeatherStation {
  id: string;
  location: string;
  condition: string;
  temperature: number;
  rainfall: number;
  risk: "low" | "medium" | "high";
  lat: number;
  lng: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  active?: boolean;
  badge?: number;
  comingSoon?: boolean;
}

export interface FieldUnit {
  id: string;
  callsign: string;
  agency: string;
  agencyColor: string;
  unitType: "patrol" | "tow" | "rapid-response" | "flood-response" | "fire-rescue" | "ambulance" | "road-maintenance" | "highway-patrol";
  status: "active" | "en-route" | "on-scene" | "standby";
  officer: string;
  lat: number;
  lng: number;
  since: string;
  incidentId?: string;
}

export interface ShiftSummary {
  name: string;
  start: string;
  end: string;
  supervisor: string;
  supervisorRank: string;
  date: string;
  totalUnits: number;
}

export interface IntegrationFeed {
  id: string;
  name: string;
  type: "cctv" | "anpr" | "sensor" | "weather" | "agency-api" | "traffic";
  status: "healthy" | "degraded" | "offline";
  latency: number;
  uptime: number;
  lastHeartbeat: string;
  dataPointsToday: number;
  source: string;
  region?: string;
}

export interface CctvZone {
  id: string;
  region: string;
  total: number;
  online: number;
  offline: number;
  maintenance: number;
}

export interface AnprHighway {
  id: string;
  highway: string;
  operator: string;
  total: number;
  active: number;
  capturesToday: number;
}

export interface SensorCategory {
  id: string;
  label: string;
  total: number;
  online: number;
  type: string;
}
