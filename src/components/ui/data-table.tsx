"use client";

import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

export interface ColumnDef<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  /** Tailwind width class applied to <th>, e.g. "w-24" or "w-[130px]" */
  width?: string;
  render: (row: T, index: number) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  rowKey?: (row: T, index: number) => string | number;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T, index: number) => string;
  emptyMessage?: string;
  emptyIcon?: React.ElementType;
  stickyHeader?: boolean;
  className?: string;
}

const alignMap = {
  left:   "text-left",
  center: "text-center",
  right:  "text-right",
} as const;

export function DataTable<T>({
  columns,
  data,
  rowKey,
  onRowClick,
  rowClassName,
  emptyMessage = "No data to display",
  emptyIcon: EmptyIcon = AlertTriangle,
  stickyHeader = true,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn("overflow-auto", className)}>
      <table className="w-full text-[11px]">
        <thead
          className={cn(
            "bg-muted/40 border-b border-border",
            stickyHeader && "sticky top-0 z-10"
          )}
        >
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider",
                  alignMap[col.align ?? "left"],
                  col.width
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={rowKey ? rowKey(row, index) : index}
              onClick={() => onRowClick?.(row)}
              className={cn(
                "border-b border-border/50 transition-colors group",
                onRowClick && "cursor-pointer",
                rowClassName?.(row, index)
              )}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn("px-4 py-2.5", alignMap[col.align ?? "left"])}
                >
                  {col.render(row, index)}
                </td>
              ))}
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length}>
                <div className="flex flex-col items-center justify-center py-16 gap-2 text-muted-foreground">
                  <EmptyIcon className="w-6 h-6 opacity-30" />
                  <p className="text-sm">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
