"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Map,
  Activity,
  AlertTriangle,
  BarChart3,
  Briefcase,
  Cpu,
  Settings,
  Shield,
  Bell,
  User,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "national", label: "Overview", icon: LayoutDashboard, href: "/national-overview", badge: 4 },
  { id: "operations", label: "Operations", icon: Activity, href: "/operations" },
  { id: "gis", label: "GIS", icon: Map, href: "/gis" },
  { id: "incidents", label: "Incidents", icon: AlertTriangle, href: "/incidents", badge: 23 },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "executive", label: "Executive", icon: Briefcase, href: "/executive" },
  { id: "integration", label: "Integration", icon: Cpu, href: "/integration" },
  { id: "admin", label: "Admin", icon: Settings, href: "/admin" },
];

export function TopNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-MY", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
      setCurrentDate(
        now.toLocaleDateString("en-MY", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-sidebar border-b border-sidebar-border">
      {/* ── Main nav row ── */}
      <div className="flex items-center h-14 px-4 gap-3">

        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0 pr-4 border-r border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-[11px] font-black text-sidebar-foreground tracking-[0.2em] uppercase leading-none">
              NITMC
            </p>
            <p className="text-[9px] text-sidebar-foreground/50 tracking-wide mt-0.5">
              National Traffic Command
            </p>
          </div>
        </div>

        {/* Nav links — desktop */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150",
                  isActive
                    ? "bg-sidebar-primary/15 text-sidebar-primary"
                    : "text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                )}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {item.label}
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      "ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold leading-none flex items-center justify-center",
                      isActive
                        ? "bg-sidebar-primary/25 text-sidebar-primary"
                        : "bg-destructive/20 text-destructive"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
                {/* Active underline */}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-sidebar-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1 lg:flex-none" />

        {/* Right side controls */}
        <div className="flex items-center gap-1.5">
          {/* Live pill */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-chart-2/15 border border-chart-2/25">
            <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
            <span className="text-[11px] font-bold text-chart-2">LIVE</span>
          </div>

          {/* Critical pill */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-destructive/15 border border-destructive/25">
            <span className="text-[11px] font-bold text-destructive">4 CRITICAL</span>
          </div>

          {/* Bell */}
          <button className="relative p-1.5 rounded-md text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-[3px] right-[3px] w-2 h-2 rounded-full bg-destructive border-2 border-sidebar" />
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-md text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            aria-label="Toggle theme"
          >
            {currentTime ? (
              theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )
            ) : (
              <Sun className="w-4 h-4 opacity-0" />
            )}
          </button>

          {/* Clock */}
          <div className="hidden sm:block text-right px-1 border-l border-sidebar-border ml-1 pl-3">
            <p className="text-xs font-mono font-bold text-sidebar-foreground tabular-nums leading-tight">
              {currentTime}
            </p>
            <p className="text-[9px] text-sidebar-foreground/45 leading-tight">
              {currentDate}
            </p>
          </div>

          {/* User avatar */}
          <div className="flex items-center gap-2 pl-2 border-l border-sidebar-border ml-1">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
              <User className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="hidden xl:block text-xs font-semibold text-sidebar-foreground">
              Operator
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-md text-sidebar-foreground/55 hover:bg-sidebar-accent ml-1 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sidebar-border bg-sidebar pb-2">
          <nav className="p-2 grid grid-cols-2 gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-primary/15 text-sidebar-primary"
                      : "text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="text-[10px] font-bold text-destructive">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
