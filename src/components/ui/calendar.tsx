"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months:               "flex flex-col sm:flex-row gap-2",
        month:                "flex flex-col gap-4",
        caption:              "flex justify-center pt-1 relative items-center w-full",
        caption_label:        "text-sm font-medium",
        nav:                  "flex items-center gap-1",
        nav_button:           cn(
          "inline-flex items-center justify-center w-7 h-7 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors text-muted-foreground"
        ),
        nav_button_previous:  "absolute left-1",
        nav_button_next:      "absolute right-1",
        table:                "w-full border-collapse",
        head_row:             "flex",
        head_cell:            "text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
        row:                  "flex w-full mt-2",
        cell:                 cn(
          "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
          "[&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected].day-range-end)]:rounded-r-md"
        ),
        day:                  cn(
          "inline-flex items-center justify-center w-8 h-8 rounded-md text-sm font-normal",
          "hover:bg-accent hover:text-accent-foreground transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        ),
        day_selected:         "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today:            "bg-accent text-accent-foreground font-semibold",
        day_outside:          "day-outside text-muted-foreground opacity-50",
        day_disabled:         "text-muted-foreground opacity-30 cursor-not-allowed",
        day_hidden:           "invisible",
        ...classNames,
      }}
      components={{
        IconLeft:  () => <ChevronLeft className="w-4 h-4" />,
        IconRight: () => <ChevronRight className="w-4 h-4" />,
      }}
      {...props}
    />
  );
}
