"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export interface DataColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  emptyMessage,
}: {
  columns: DataColumn<T>[];
  rows: T[];
  emptyMessage?: string;
}) {
  const t = useTranslations("admin.common");
  const resolvedEmptyMessage = emptyMessage ?? t("noRecords");

  if (rows.length === 0) {
    return (
      <div className="rounded-md border border-border p-10 text-center text-sm font-light text-muted-foreground">
        {resolvedEmptyMessage}
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-md border border-border">
      <table className="w-full border-collapse text-left text-sm font-normal">
        <thead>
          <tr className="border-b border-border bg-muted">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-4 py-3 text-sm font-normal text-muted-foreground",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.id} className="bg-background">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn("px-4 py-3.5 align-middle", col.className)}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
