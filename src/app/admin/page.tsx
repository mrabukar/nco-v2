"use client";

import { useState } from "react";
import {
  Users,
  Building2,
  Settings,
  ClipboardList,
  Search,
  Shield,
  Eye,
  UserCog,
  UserCheck,
  CheckCircle2,
  XCircle,
  Lock,
  Phone,
  Mail,
  Globe,
  Bell,
  Database,
  RefreshCw,
  Clock,
  AlertTriangle,
  Info,
  ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import type { ColumnDef } from "@/components/ui/data-table";
import { cn } from "@/lib/utils";
import { agencyStatuses } from "@/lib/mock-data";

// ── Inline mock data ──────────────────────────────────────────────────────────

type UserRole   = "admin" | "supervisor" | "operator" | "viewer";
type UserStatus = "active" | "inactive" | "locked";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  agency: string;
  status: UserStatus;
  lastActive: string;
}

interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  details: string;
  severity: "info" | "warning" | "critical";
}

const USERS: AdminUser[] = [
  { id: "u1",  name: "DSP Ahmad Zaki bin Ramli",  email: "ahmad.zaki@nitmc.gov.my",    role: "admin",      agency: "NITMC",  status: "active",   lastActive: "10:58" },
  { id: "u2",  name: "Insp Hazwan Razali",         email: "hazwan.r@jkr.gov.my",        role: "supervisor", agency: "JKR",    status: "active",   lastActive: "10:47" },
  { id: "u3",  name: "Sgt Raju Kumar",             email: "raju.kumar@pdrm.gov.my",     role: "operator",   agency: "PDRM",   status: "active",   lastActive: "10:53" },
  { id: "u4",  name: "Insp Ahmad Fadzil",          email: "a.fadzil@jkr.gov.my",        role: "operator",   agency: "JKR",    status: "active",   lastActive: "09:30" },
  { id: "u5",  name: "Cpl Faiz Amri",              email: "faiz.amri@pdrm.gov.my",      role: "operator",   agency: "PDRM",   status: "active",   lastActive: "10:04" },
  { id: "u6",  name: "Nurul Ain bt Hamid",         email: "nurul.ain@jps.gov.my",       role: "viewer",     agency: "JPS",    status: "active",   lastActive: "09:55" },
  { id: "u7",  name: "Para Tan Bee Kim",           email: "tan.beekim@aabar.com.my",    role: "operator",   agency: "AABAR",  status: "active",   lastActive: "08:30" },
  { id: "u8",  name: "Op Kamal Hassan",            email: "kamal.h@plus.com.my",        role: "viewer",     agency: "PLUS",   status: "inactive", lastActive: "Yesterday" },
  { id: "u9",  name: "FFA Azmi Salleh",            email: "azmi.s@bomba.gov.my",        role: "operator",   agency: "BOMBA",  status: "active",   lastActive: "10:31" },
  { id: "u10", name: "Insp Rashid Omar",           email: "rashid.omar@jps.gov.my",     role: "supervisor", agency: "JPS",    status: "active",   lastActive: "09:45" },
  { id: "u11", name: "Op Melvin Joseph",           email: "melvin.j@aabar.com.my",      role: "operator",   agency: "AABAR",  status: "locked",   lastActive: "2 days ago" },
];

const AUDIT_LOG: AuditEntry[] = [
  { id: "al1",  timestamp: "10:52", user: "DSP Ahmad Zaki",    action: "Escalated Incident",   target: "INC-009",       details: "Severity upgraded to Critical — KESAS lorry rollover",       severity: "critical" },
  { id: "al2",  timestamp: "10:44", user: "System",            action: "Feed Alert",            target: "Loop Detectors",details: "Latency exceeded 200ms threshold — JKR Sensor Network",       severity: "warning"  },
  { id: "al3",  timestamp: "10:31", user: "DSP Ahmad Zaki",    action: "Assigned Unit",         target: "INC-008",       details: "B-KL-01 assigned to MEX oil spill — BOMBA Hazmat",            severity: "info"     },
  { id: "al4",  timestamp: "10:14", user: "Op Melvin Joseph",  action: "Login Attempt",         target: "System",        details: "Failed login — account locked after 3 attempts",              severity: "critical" },
  { id: "al5",  timestamp: "09:55", user: "System",            action: "Feed Restored",         target: "CCTV PJ Zone",  details: "12 cameras back online — Petaling Jaya north cluster",        severity: "info"     },
  { id: "al6",  timestamp: "09:38", user: "Insp Hazwan Razali",action: "Config Change",         target: "Alert Threshold",details: "Congestion warning threshold updated: 60% → 65%",            severity: "warning"  },
  { id: "al7",  timestamp: "09:22", user: "System",            action: "Auto-Escalation",       target: "INC-003",       details: "LPT2 flood unacknowledged for 15 min — escalated to supervisor",severity: "warning" },
  { id: "al8",  timestamp: "09:05", user: "DSP Ahmad Zaki",    action: "User Role Changed",     target: "Nurul Ain",     details: "Role updated from Operator → Viewer (access review)",         severity: "info"     },
  { id: "al9",  timestamp: "08:58", user: "Insp Rashid Omar",  action: "Incident Created",      target: "INC-003",       details: "Flash flood — LPT2 KM 88 — JPS notified",                    severity: "info"     },
  { id: "al10", timestamp: "07:02", user: "System",            action: "Shift Start",           target: "Morning Shift", details: "DSP Ahmad Zaki logged in — Morning Shift 07:00 commenced",    severity: "info"     },
];

const AGENCY_CONFIG = [
  { id: "pdrm",  contact: "CP Dato' Ramlan Harun",  hotline: "+603-2266 2222", endpoint: "api.pdrm.gov.my/nitmc/v2",     sla: "99.5%", color: "#3b82f6" },
  { id: "jkr",   contact: "Ir. Hafiz Mohd Noor",    hotline: "+603-2711 1100", endpoint: "api.jkr.gov.my/tms/feed",      sla: "98.0%", color: "#22c55e" },
  { id: "plus",  contact: "Encik Farouk Abdullah",  hotline: "+1800-88-0000",  endpoint: "tmc.plus.com.my/api/nitmc",    sla: "99.8%", color: "#f59e0b" },
  { id: "jps",   contact: "Ir. Norhasimah Kadir",   hotline: "+603-8889 2500", endpoint: "api.jps.gov.my/flood/stream",  sla: "97.5%", color: "#06b6d4" },
  { id: "bomba", contact: "KPB Zamri Hussain",      hotline: "+603-2115 1888", endpoint: "dispatch.bomba.gov.my/nitmc",  sla: "99.0%", color: "#ef4444" },
  { id: "aabar", contact: "Encik Suresh Nair",      hotline: "+1800-22-2722",  endpoint: "ops.aabar.com.my/api/feed",    sla: "98.5%", color: "#8b5cf6" },
];

// ── Config state type ─────────────────────────────────────────────────────────
interface SysConfig {
  congestionWarn: number;
  congestionCrit: number;
  incidentAgeWarn: number;
  autoEscalate: boolean;
  autoEscalateMin: number;
  smsAlerts: boolean;
  emailDigest: boolean;
  pushAlerts: boolean;
  logRetention: number;
  archiveAfter: number;
  refreshInterval: number;
}

// ── Role config ───────────────────────────────────────────────────────────────
const ROLE_CFG: Record<UserRole, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  admin:      { label: "Admin",      color: "text-destructive", bg: "bg-destructive/10", icon: Shield    },
  supervisor: { label: "Supervisor", color: "text-chart-3",     bg: "bg-chart-3/10",     icon: UserCog   },
  operator:   { label: "Operator",   color: "text-primary",     bg: "bg-primary/10",     icon: UserCheck },
  viewer:     { label: "Viewer",     color: "text-chart-2",     bg: "bg-chart-2/10",     icon: Eye       },
};

const STATUS_CFG: Record<UserStatus, { label: string; dot: string; text: string }> = {
  active:   { label: "Active",   dot: "bg-chart-2",     text: "text-chart-2"     },
  inactive: { label: "Inactive", dot: "bg-muted-foreground", text: "text-muted-foreground" },
  locked:   { label: "Locked",   dot: "bg-destructive", text: "text-destructive" },
};

const AUDIT_SEV_CFG = {
  info:     { icon: Info,          color: "text-primary",      bg: "bg-primary/10",      border: "border-primary/15"    },
  warning:  { icon: AlertTriangle, color: "text-chart-3",      bg: "bg-chart-3/10",      border: "border-chart-3/20"    },
  critical: { icon: AlertTriangle, color: "text-destructive",  bg: "bg-destructive/10",  border: "border-destructive/20" },
} as const;

const TABS = [
  { id: "users",   label: "User Management", icon: Users       },
  { id: "agencies",label: "Agencies",        icon: Building2   },
  { id: "config",  label: "System Config",   icon: Settings    },
  { id: "audit",   label: "Audit Log",       icon: ClipboardList },
] as const;

type TabId = typeof TABS[number]["id"];

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const [activeTab, setActiveTab]   = useState<TabId>("users");
  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");
  const [config, setConfig]         = useState<SysConfig>({
    congestionWarn: 65, congestionCrit: 85, incidentAgeWarn: 30,
    autoEscalate: true, autoEscalateMin: 15,
    smsAlerts: true, emailDigest: true, pushAlerts: false,
    logRetention: 90, archiveAfter: 365, refreshInterval: 30,
  });

  const filteredUsers = USERS.filter((u) => {
    const matchSearch = userSearch === "" ||
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const activeCount   = USERS.filter((u) => u.status === "active").length;
  const adminCount    = USERS.filter((u) => u.role === "admin").length;
  const supervisorCount = USERS.filter((u) => u.role === "supervisor").length;

  function toggle(key: keyof SysConfig) {
    setConfig((c) => ({ ...c, [key]: !c[key] }));
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 h-full overflow-auto">

        {/* ── Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">Admin</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              User management · Agency config · System settings · Audit log
            </p>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-destructive/10 text-destructive border border-destructive/20">
            <Shield className="w-3.5 h-3.5" />
            Admin Access
          </span>
        </div>

        {/* ── Tab bar ── */}
        <div className="flex items-center gap-1 p-1 bg-muted/40 rounded-xl border border-border/60 w-fit">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-[12px] font-semibold transition-colors",
                activeTab === id
                  ? "bg-background text-foreground shadow-sm border border-border/60"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* ═══════════════════════ USERS TAB ═══════════════════════ */}
        {activeTab === "users" && (
          <div className="flex flex-col gap-4">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: "Total Users",  value: USERS.length,    color: "text-primary",     icon: Users     },
                { label: "Active",       value: activeCount,     color: "text-chart-2",     icon: CheckCircle2 },
                { label: "Admins",       value: adminCount,      color: "text-destructive", icon: Shield    },
                { label: "Supervisors",  value: supervisorCount, color: "text-chart-3",     icon: UserCog   },
              ].map(({ label, value, color, icon: Icon }) => (
                <Card key={label} className="px-4 py-3 flex items-center gap-3 border-border/40">
                  <Icon className={cn("w-5 h-5 shrink-0", color)} />
                  <div>
                    <p className={cn("text-2xl font-extrabold tabular-nums leading-none", color)}>{value}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{label}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search name or email…"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-[12px] bg-muted/40 border border-border rounded-lg outline-none focus:ring-1 focus:ring-primary/40 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex items-center gap-1">
                {(["all", "admin", "supervisor", "operator", "viewer"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRoleFilter(r)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-[11px] font-semibold capitalize transition-colors",
                      roleFilter === r
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    {r === "all" ? "All Roles" : r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            {(() => {
              const userColumns: ColumnDef<AdminUser>[] = [
                {
                  key: "user",
                  header: "User",
                  render: (user) => (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-[10px] font-black text-primary">
                        {initials(user.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{user.name}</p>
                        <p className="text-[10px] text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  ),
                },
                {
                  key: "role",
                  header: "Role",
                  width: "w-27.5",
                  render: (user) => {
                    const role = ROLE_CFG[user.role];
                    const RoleIcon = role.icon;
                    return (
                      <span className={cn("flex items-center gap-1.5 w-fit px-2 py-0.5 rounded-full text-[10px] font-semibold", role.bg, role.color)}>
                        <RoleIcon className="w-3 h-3" />
                        {role.label}
                      </span>
                    );
                  },
                },
                {
                  key: "agency",
                  header: "Agency",
                  width: "w-20",
                  render: (user) => (
                    <span className="font-semibold text-foreground">{user.agency}</span>
                  ),
                },
                {
                  key: "status",
                  header: "Status",
                  width: "w-24",
                  render: (user) => {
                    const status = STATUS_CFG[user.status];
                    return (
                      <div className="flex items-center gap-1.5">
                        <span className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
                        <span className={cn("font-semibold", status.text)}>{status.label}</span>
                      </div>
                    );
                  },
                },
                {
                  key: "lastActive",
                  header: "Last Active",
                  width: "w-24",
                  render: (user) => (
                    <span className="text-muted-foreground tabular-nums">{user.lastActive}</span>
                  ),
                },
                {
                  key: "actions",
                  header: "Actions",
                  align: "right",
                  width: "w-24",
                  render: (user) => (
                    <div className="flex items-center justify-end gap-1.5">
                      <button className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                        Edit
                      </button>
                      {user.status === "locked" ? (
                        <button className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-chart-2/10 hover:bg-chart-2/20 text-chart-2 transition-colors">
                          Unlock
                        </button>
                      ) : (
                        <button className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-destructive/10 hover:bg-destructive/20 text-destructive transition-colors">
                          {user.status === "active" ? "Disable" : "Enable"}
                        </button>
                      )}
                    </div>
                  ),
                },
              ];
              return (
                <Card className="border-border/40 overflow-hidden">
                  <DataTable
                    columns={userColumns}
                    data={filteredUsers}
                    rowKey={(u) => u.id}
                    rowClassName={() => "hover:bg-muted/20"}
                    emptyMessage="No users match your search."
                  />
                </Card>
              );
            })()}
          </div>
        )}

        {/* ═══════════════════════ AGENCIES TAB ═══════════════════════ */}
        {activeTab === "agencies" && (
          <div className="grid grid-cols-2 gap-4">
            {agencyStatuses.map((agency) => {
              const cfg = AGENCY_CONFIG.find((c) => c.id === agency.id)!;
              return (
                <Card key={agency.id} className="border-border/40 overflow-hidden">
                  {/* Header band */}
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-border"
                    style={{ borderLeftWidth: 3, borderLeftColor: agency.color }}>
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-black text-white shrink-0"
                      style={{ background: agency.color }}
                    >
                      {agency.abbreviation.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-foreground">{agency.abbreviation}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{agency.name}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        agency.status === "active" ? "bg-chart-2 animate-pulse" : "bg-chart-3"
                      )} />
                      <span className={cn(
                        "text-[10px] font-semibold capitalize",
                        agency.status === "active" ? "text-chart-2" : "text-chart-3"
                      )}>
                        {agency.status}
                      </span>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div className="p-4 grid grid-cols-2 gap-3 text-[11px]">
                    <div className="flex items-start gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Contact</p>
                        <p className="font-semibold text-foreground">{cfg.contact}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Hotline</p>
                        <p className="font-semibold text-foreground">{cfg.hotline}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 col-span-2">
                      <Globe className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-wider">API Endpoint</p>
                        <p className="font-mono text-[10px] text-foreground">{cfg.endpoint}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer stats */}
                  <div className="px-4 py-3 border-t border-border/50 grid grid-cols-3 gap-2 text-center">
                    {[
                      { label: "Units",      value: agency.units,           color: "text-foreground" },
                      { label: "Active Inc.", value: agency.activeIncidents, color: agency.activeIncidents > 0 ? "text-chart-3" : "text-chart-2" },
                      { label: "SLA Target", value: cfg.sla,                color: "text-chart-2" },
                    ].map(({ label, value, color }) => (
                      <div key={label}>
                        <p className={cn("text-sm font-extrabold tabular-nums", color)}>{value}</p>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-wide">{label}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* ═══════════════════════ SYSTEM CONFIG TAB ═══════════════════════ */}
        {activeTab === "config" && (
          <div className="grid grid-cols-2 gap-4">

            {/* Alert Thresholds */}
            <Card className="border-border/40">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <AlertTriangle className="w-4 h-4 text-chart-3" />
                <p className="text-sm font-semibold">Alert Thresholds</p>
              </div>
              <div className="p-4 flex flex-col gap-4">
                {[
                  { key: "congestionWarn" as const, label: "Congestion Warning (%)", min: 40, max: 80 },
                  { key: "congestionCrit" as const, label: "Congestion Critical (%)", min: 60, max: 100 },
                  { key: "incidentAgeWarn" as const, label: "Unresolved Incident Alert (min)", min: 10, max: 120 },
                  { key: "autoEscalateMin" as const, label: "Auto-Escalation Delay (min)", min: 5, max: 60 },
                ].map(({ key, label, min, max }) => (
                  <div key={key}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[11px] text-muted-foreground">{label}</span>
                      <span className="text-[11px] font-bold text-foreground tabular-nums">{config[key]}</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={config[key] as number}
                      onChange={(e) => setConfig((c) => ({ ...c, [key]: Number(e.target.value) }))}
                      className="w-full h-1.5 accent-primary cursor-pointer"
                    />
                    <div className="flex justify-between mt-0.5">
                      <span className="text-[9px] text-muted-foreground/50">{min}</span>
                      <span className="text-[9px] text-muted-foreground/50">{max}</span>
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-1 border-t border-border/50">
                  <div>
                    <p className="text-[11px] font-semibold text-foreground">Auto-Escalation</p>
                    <p className="text-[10px] text-muted-foreground">Escalate unacknowledged incidents</p>
                  </div>
                  <button
                    onClick={() => toggle("autoEscalate")}
                    className={cn(
                      "w-10 h-5.5 rounded-full transition-colors relative shrink-0",
                      config.autoEscalate ? "bg-primary" : "bg-muted"
                    )}
                  >
                    <span className={cn(
                      "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
                      config.autoEscalate ? "translate-x-5" : "translate-x-0.5"
                    )} />
                  </button>
                </div>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="border-border/40">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <Bell className="w-4 h-4 text-primary" />
                <p className="text-sm font-semibold">Notifications</p>
              </div>
              <div className="p-4 flex flex-col gap-3">
                {[
                  { key: "smsAlerts" as const,   label: "SMS Alerts",        sub: "Critical incidents via SMS to duty officers", icon: Phone },
                  { key: "emailDigest" as const,  label: "Email Digest",      sub: "Hourly summary to supervisors and above",      icon: Mail  },
                  { key: "pushAlerts" as const,   label: "Push Notifications",sub: "Browser push for all operators on shift",      icon: Bell  },
                ].map(({ key, label, sub, icon: Icon }) => (
                  <div key={key} className="flex items-center justify-between gap-4 py-2 border-b border-border/40 last:border-0">
                    <div className="flex items-start gap-2.5">
                      <Icon className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[12px] font-semibold text-foreground">{label}</p>
                        <p className="text-[10px] text-muted-foreground">{sub}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggle(key)}
                      className={cn(
                        "w-10 h-5.5 rounded-full transition-colors relative shrink-0",
                        config[key] ? "bg-primary" : "bg-muted"
                      )}
                    >
                      <span className={cn(
                        "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
                        config[key] ? "translate-x-5" : "translate-x-0.5"
                      )} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Data Retention */}
            <Card className="border-border/40">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <Database className="w-4 h-4 text-chart-5" />
                <p className="text-sm font-semibold">Data Retention</p>
              </div>
              <div className="p-4 flex flex-col gap-4">
                {[
                  { key: "logRetention" as const,  label: "Incident Log Retention (days)", min: 30, max: 365 },
                  { key: "archiveAfter" as const,  label: "Archive After (days)",          min: 90, max: 730 },
                ].map(({ key, label, min, max }) => (
                  <div key={key}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[11px] text-muted-foreground">{label}</span>
                      <span className="text-[11px] font-bold text-foreground tabular-nums">{config[key]} days</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={config[key] as number}
                      onChange={(e) => setConfig((c) => ({ ...c, [key]: Number(e.target.value) }))}
                      className="w-full h-1.5 accent-primary cursor-pointer"
                    />
                    <div className="flex justify-between mt-0.5">
                      <span className="text-[9px] text-muted-foreground/50">{min}d</span>
                      <span className="text-[9px] text-muted-foreground/50">{max}d</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Display & Performance */}
            <Card className="border-border/40">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
                <RefreshCw className="w-4 h-4 text-chart-2" />
                <p className="text-sm font-semibold">Display & Performance</p>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[11px] text-muted-foreground">Dashboard Refresh Interval (sec)</span>
                    <span className="text-[11px] font-bold text-foreground tabular-nums">{config.refreshInterval}s</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={120}
                    step={5}
                    value={config.refreshInterval}
                    onChange={(e) => setConfig((c) => ({ ...c, refreshInterval: Number(e.target.value) }))}
                    className="w-full h-1.5 accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between mt-0.5">
                    <span className="text-[9px] text-muted-foreground/50">10s</span>
                    <span className="text-[9px] text-muted-foreground/50">120s</span>
                  </div>
                </div>

                <div className="pt-1 border-t border-border/50 flex flex-col gap-2">
                  {[
                    { label: "Timezone",        value: "Asia/Kuala_Lumpur (UTC+8)" },
                    { label: "Date Format",      value: "DD/MM/YYYY"                },
                    { label: "System Version",   value: "v1.0.0 — NITMC NCOP"       },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

          </div>
        )}

        {/* ═══════════════════════ AUDIT LOG TAB ═══════════════════════ */}
        {activeTab === "audit" && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>Showing {AUDIT_LOG.length} entries for Wed, 10 Jun 2026 — Morning Shift</span>
            </div>

            {AUDIT_LOG.map((entry, idx) => {
              const sev = AUDIT_SEV_CFG[entry.severity];
              const SevIcon = sev.icon;
              const isLast = idx === AUDIT_LOG.length - 1;
              return (
                <div key={entry.id} className="relative flex gap-4">
                  {/* Timeline line */}
                  {!isLast && (
                    <div className="absolute left-[19px] top-8 bottom-0 w-px bg-border" />
                  )}

                  {/* Icon node */}
                  <div className={cn(
                    "w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 z-10",
                    sev.bg, sev.border
                  )}>
                    <SevIcon className={cn("w-4 h-4", sev.color)} />
                  </div>

                  {/* Content */}
                  <Card className={cn("flex-1 border px-4 py-3 mb-1", sev.border, "bg-card")}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[12px] font-bold text-foreground">{entry.action}</span>
                          <ChevronRight className="w-3 h-3 text-muted-foreground/40" />
                          <span className={cn("text-[11px] font-semibold", sev.color)}>{entry.target}</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5">{entry.details}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] font-semibold text-foreground tabular-nums">{entry.timestamp}</p>
                        <p className="text-[10px] text-muted-foreground">{entry.user}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </AppShell>
  );
}
