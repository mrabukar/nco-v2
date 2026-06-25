I reviewed the uploaded NITMC documents. Design the dashboard as a **National Common Operating Picture (NCOP)**: one unified platform for traffic visibility, incidents, GIS, analytics, reporting, and multi-agency coordination. The documents define NITMC as a national platform for transportation monitoring, incident management, analytics, executive decision support, and smart mobility.

## 1. System Overview

**NITMC Dashboard = national traffic intelligence command dashboard**

Main purpose:

1. Collect data from CCTV, traffic signals, ANPR, IoT sensors, weather, GIS, mobile apps, social media/news feeds.
2. Integrate and clean the data.
3. Convert raw data into intelligence.
4. Display it through dashboards, GIS maps, alerts, reports, and War Room views.
5. Support operators, analysts, executives, and multi-agency teams.

The future operating model should follow:

**Collection → Integration → Processing → Analytics → Decision Support → Response → Continuous Improvement**

## 2. Recommended Architecture

```text
[External Data Sources]
 CCTV | Traffic Signal | ANPR | IoT Sensors | Weather | GIS | Mobile App | Public Transport | Social Media
        ↓
[Data Acquisition Layer]
 API | MQTT/Event Streaming | Database Sync | File Upload | Video Metadata | Batch Import
        ↓
[Integration Layer]
 API Gateway | Message Queue | Event Router | Data Sync | Service Orchestration
        ↓
[Data Processing Engine]
 Validation | Cleansing | Transformation | Harmonisation | Correlation | Data Quality
        ↓
[Data Storage Layer]
 Operational DB | Time-Series DB | GIS Database | Historical Data Lake | Metadata | Master Data
        ↓
[Analytics & Intelligence Layer]
 Congestion Forecast | Incident Prediction | Trend Analysis | Route Optimisation | Executive Intelligence
        ↓
[Dashboard / Application Layer]
 National Dashboard | Operations Dashboard | GIS Dashboard | Incident Dashboard | Analytics Dashboard | Reports
        ↓
[Users]
 Operator | Supervisor | GIS Analyst | Executive | Admin | External Agency
```

This matches the six-layer architecture required in the SDS: **Presentation, Application, Integration, Data, Analytics, Infrastructure**.

## 3. Dashboard Modules to Build

Build the dashboard using these core modules:

| Module                      | Purpose                                                         |
| --------------------------- | --------------------------------------------------------------- |
| **National Dashboard**      | Malaysia-wide operational visibility                            |
| **Operations Dashboard**    | Real-time traffic, signal, sensor, CCTV, weather status         |
| **GIS Dashboard**           | Map-based view of roads, assets, incidents, corridors, heatmaps |
| **Incident Dashboard**      | Incident detection, assignment, escalation, closure             |
| **Analytics Dashboard**     | Congestion forecast, incident prediction, mobility trend        |
| **Executive Dashboard**     | KPI, national summary, agency performance, strategic reports    |
| **Integration Monitoring**  | Data feed health, latency, throughput, error detection          |
| **Admin & User Management** | Role-based access, agency management, configuration             |

The SRA specifically requires Executive, Operations, GIS, Incident, Analytics, Strategic Reporting, and Operational Reporting dashboards.

## 4. Main Dashboard Layout

Use this layout:

```text
TOP BAR
NITMC Logo | National Status | Search | Alert Bell | User Role | Time

LEFT MENU
National Overview
Operations
GIS Map
Incidents
Traffic Signals
CCTV / Video Analytics
ANPR
IoT Sensors
Weather
Analytics
Reports
Integration Health
Admin

MAIN SCREEN
KPI Cards
Live GIS Map
Incident List
Traffic Condition Chart
Camera / Sensor Status
Alert Timeline
Agency Coordination Panel

RIGHT PANEL
Critical Alerts
Incident Detail
Recommended Action
Agency Contact / Escalation
```

## 5. Important KPI Cards

Use these as first-page cards:

| KPI                   | Example       |
| --------------------- | ------------- |
| Active Incidents      | 23            |
| Critical Incidents    | 4             |
| Congestion Index      | 78%           |
| Average Speed         | 42 km/h       |
| CCTV Online           | 1,245 / 1,300 |
| Traffic Signal Faults | 18            |
| ANPR Events Today     | 240,000       |
| Data Feed Health      | 96%           |
| Weather Risk Alerts   | 5             |
| SLA Compliance        | 99.2%         |

## 6. GIS Map Design

The GIS should be the centre of the dashboard. Required GIS capabilities include interactive mapping, asset mapping, incident mapping, geofencing, route analysis, corridor analytics, heat mapping, and historical playback.

Map layers:

```text
Road Network
Administrative Boundaries
Traffic Conditions
CCTV Locations
Traffic Signal Junctions
ANPR Points
IoT Sensors
Weather Stations
Incident Locations
Flood / Environmental Risk
Agency Zones
```

## 7. Data Flow Example

Example for incident detection:

```text
CCTV / ANPR / Sensor detects abnormal event
        ↓
Event sent via API / stream / message queue
        ↓
Integration layer receives event
        ↓
Processing engine validates and correlates location/time/source
        ↓
Analytics engine classifies severity
        ↓
Dashboard creates alert
        ↓
Operator verifies
        ↓
Incident assigned to agency
        ↓
Escalation and closure recorded
        ↓
Executive report updated
```

## 8. Technology Stack Suggestion

For tender proposal, keep it technology-neutral, but internally you can propose:

| Layer       | Suggested Tech                      |
| ----------- | ----------------------------------- |
| Frontend    | React / Next.js                     |
| UI          | Material UI / Tailwind              |
| Map         | Leaflet / Mapbox / ArcGIS           |
| Backend API | Django / FastAPI / Node.js          |
| Realtime    | MQTT / Kafka / RabbitMQ / WebSocket |
| Database    | PostgreSQL + PostGIS                |
| Time-Series | InfluxDB / TimescaleDB              |
| Data Lake   | MinIO / S3-compatible storage       |
| Analytics   | Python, ML models, Spark optional   |
| Auth        | Keycloak / SSO / RBAC               |
| Monitoring  | Grafana, Prometheus, ELK            |
| Deployment  | Docker / Kubernetes / VM HA         |

## 9. Dashboard Design Principle

Design it in phases:

**Phase 1 – Foundation:** user login, role access, national overview, GIS map, basic data ingestion.
**Phase 2 – Integration:** connect CCTV, signal, ANPR, IoT, weather, GIS, incident systems.
**Phase 3 – Intelligence:** analytics, congestion forecast, incident prediction.
**Phase 4 – War Room:** video wall, executive view, multi-agency coordination.
**Phase 5 – Future Mobility:** digital twin, connected vehicle, smart city, MaaS integration.

This follows the preliminary roadmap: Foundation, Integration, Intelligence, Optimisation, Future Mobility.
