import React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  showWordmark = true,
  size = "md",
}: {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md";
}) {
  const badgeSize = size === "sm" ? "w-8 h-8 text-sm" : "w-9 h-9 text-base";
  const textSize = size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <span
        className={cn(
          "rounded-full bg-ink text-lime flex items-center justify-center font-display font-bold shrink-0 dark:border dark:border-lime/35",
          badgeSize
        )}
        aria-hidden="true"
      >
        Z
      </span>
      {showWordmark && (
        <span className={cn("font-display font-semibold tracking-tight leading-none", textSize)}>
          ZeroBrighter
        </span>
      )}
    </span>
  );
}
