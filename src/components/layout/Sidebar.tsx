"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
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
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    id: "national",
    label: "National Overview",
    icon: LayoutDashboard,
    href: "/national-overview",
    badge: 4,
  },
  {
    id: "operations",
    label: "Operations",
    icon: Activity,
    href: "/operations",
  },
  { id: "gis", label: "GIS Dashboard", icon: Map, href: "/gis" },
  {
    id: "incidents",
    label: "Incidents",
    icon: AlertTriangle,
    href: "/incidents",
    badge: 23,
  },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  {
    id: "executive",
    label: "Executive View",
    icon: Briefcase,
    href: "/executive",
  },
  {
    id: "integration",
    label: "Integration Health",
    icon: Cpu,
    href: "/integration",
  },
  { id: "admin", label: "Admin", icon: Settings, href: "/admin" },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({
  open = false,
  onClose,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    onClose?.();
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 bg-sidebar border-r border-sidebar-border flex flex-col z-40",
        "transition-[width,transform] duration-300 ease-in-out",
        collapsed ? "w-14 overflow-visible" : "w-56 overflow-hidden",
        "lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full",
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center h-14 border-b border-sidebar-border shrink-0",
          collapsed ? "justify-center px-0" : "gap-2.5 px-4",
        )}
      >
        <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary/20 border border-primary/40 shrink-0">
          <Shield className="w-4 h-4 text-primary" />
        </div>
        {!collapsed && (
          <>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-sidebar-foreground tracking-widest uppercase leading-none">
                NITMC
              </p>
              <p className="text-[9px] text-muted-foreground tracking-wide leading-tight mt-0.5">
                National Traffic Command
              </p>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md hover:bg-sidebar-accent text-muted-foreground shrink-0"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Nav */}
      <nav
        className={cn(
          "flex-1 py-3 px-2 space-y-0.5",
          collapsed ? "overflow-visible" : "overflow-y-auto",
        )}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <div key={item.id} className="relative group/nav">
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors",
                  collapsed && "justify-center px-0 py-2.5",
                  isActive
                    ? "bg-primary/10 text-primary font-semibold border border-primary/15 border-l-[3px] border-l-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && (
                  <>
                    <span className="truncate flex-1">{item.label}</span>
                    {item.badge !== undefined && (
                      <Badge
                        variant={isActive ? "default" : "secondary"}
                        className={cn(
                          "ml-auto text-[10px] py-0 px-1.5",
                          isActive &&
                            "bg-primary/30 text-primary border-primary/30",
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {isActive && (
                      <ChevronRight className="w-3 h-3 text-primary shrink-0" />
                    )}
                  </>
                )}
              </Link>

              {/* Hover label tooltip — collapsed mode only */}
              {collapsed && (
                <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50">
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-popover border border-border text-foreground text-xs rounded-md whitespace-nowrap shadow-md opacity-0 group-hover/nav:opacity-100 transition-opacity duration-150">
                    {item.label}
                    {item.badge !== undefined && (
                      <span className="px-1 py-0.5 rounded-sm bg-primary/20 text-primary text-[10px] font-semibold leading-none">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className={cn(
          "px-2 py-3 border-t border-sidebar-border shrink-0",
          collapsed ? "flex justify-center" : "",
        )}
      >
        {/* {!collapsed && (
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <span className="w-1.5 h-1.5 rounded-full bg-chart-2 animate-pulse" />
            <span className="text-[10px] text-muted-foreground">
              Live — All systems operational
            </span>
          </div>
        )} */}
        <button
          // variant={"ghost"}
          onClick={onToggleCollapse}
          className={cn(
            "flex items-center gap-2 rounded-md text-xs text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors cursor-pointer",
            collapsed ? "w-9 h-9 justify-center" : "w-full px-3 py-2",
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
