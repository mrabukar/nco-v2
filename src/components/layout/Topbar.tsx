"use client";

import { useState, useEffect } from "react";
import { Bell, Search, User, Wifi, Menu, Sun, Moon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/layout/ThemeProvider";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onMenuClick?: () => void;
  sidebarCollapsed?: boolean;
}

export function Topbar({ onMenuClick, sidebarCollapsed = false }: TopbarProps) {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-MY", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
      setCurrentDate(
        now.toLocaleDateString("en-MY", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className={cn("fixed top-0 left-0 right-0 h-14 bg-card border-b border-border flex items-center px-3 sm:px-4 gap-2 sm:gap-4 z-30 transition-[left] duration-300 ease-in-out", sidebarCollapsed ? "lg:left-14" : "lg:left-56")}>
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded-md hover:bg-muted/60 transition-colors text-muted-foreground shrink-0"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Page title area */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="hidden sm:block text-xs text-muted-foreground uppercase tracking-widest font-medium">
          NCOP
        </span>
        <span className="hidden sm:block text-muted-foreground/40">/</span>
        <span className="text-sm font-semibold text-foreground truncate">
          <span className="hidden md:inline">
            National Common Operating Picture
          </span>
          <span className="md:hidden">NCOP</span>
        </span>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-muted/60 border border-border rounded-md px-3 py-1.5 w-48 lg:w-64">
        <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        <input
          type="text"
          placeholder="Search incidents, roads…"
          className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none flex-1"
        />
      </div>

      <Separator orientation="vertical" className="hidden sm:block h-5" />

      {/* System status */}
      <div className="hidden lg:flex items-center gap-1.5">
        <Wifi className="w-3.5 h-3.5 text-chart-2" />
        <span className="text-[11px] text-chart-2 font-medium">LIVE</span>
      </div>

      {/* Alerts bell */}
      <button className="relative p-1.5 rounded-md hover:bg-muted/60 transition-colors shrink-0">
        <Bell className="w-4 h-4 text-muted-foreground" />
        <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-destructive border border-background" />
      </button>

      {/* Incident badge */}
      <div className="hidden sm:flex items-center gap-1.5">
        <Badge
          variant="destructive"
          className="text-[10px] py-0.5 px-2 font-medium"
        >
          4 CRITICAL
        </Badge>
      </div>

      <Separator orientation="vertical" className="hidden sm:block h-5" />

      {/* Theme toggle */}
      <Button
        variant={"ghost"}
        onClick={toggleTheme}
        className={cn(
          "p-1.5 rounded-md hover:bg-muted/60 transition-colors shrink-0",
          "text-muted-foreground hover:text-foreground cursor-pointer",
        )}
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
      </Button>

      <Separator orientation="vertical" className="hidden sm:block h-5" />

      {/* Time */}
      <div className="text-right hidden sm:block shrink-0">
        <p className="text-sm font-mono font-semibold text-foreground tabular-nums">
          {currentTime}
        </p>
        <p className="text-[10px] text-muted-foreground">{currentDate}</p>
      </div>

      {/* User */}
      <button className="flex items-center gap-2 p-1.5 rounded-md hover:bg-muted/60 transition-colors shrink-0">
        <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
          <User className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="hidden lg:block text-xs text-foreground font-medium">
          Operator
        </span>
      </button>
    </header>
  );
}
