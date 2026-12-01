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
  const iconSize = size === "sm" ? "h-6 w-6" : "h-7 w-7";
  const textSize = size === "sm" ? "text-base" : "text-lg";

  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSize, "shrink-0")}
        aria-hidden="true"
      >
        {/* 270-degree open ring (12 o'clock counter-clockwise to 3 o'clock) */}
        <path
          d="M 46 22 A 32 32 0 1 0 78 54"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Center dot */}
        <circle cx="46" cy="54" r="8" fill="currentColor" />
        {/* 4-point star at top-right */}
        <path
          d="M 78 6 Q 78 22 94 22 Q 78 22 78 38 Q 78 22 62 22 Q 78 22 78 6 Z"
          fill="currentColor"
        />
      </svg>
      {showWordmark && (
        <span className={cn("tracking-tight leading-none", textSize)}>
          <span className="font-light">Zero</span>
          <span className="font-normal">Brighter</span>
        </span>
      )}
    </span>
  );
}
