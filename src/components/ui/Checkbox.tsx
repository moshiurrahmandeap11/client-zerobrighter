import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps {
  id?: string;
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function Checkbox({
  id,
  label,
  checked,
  onChange,
  className,
}: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2.5 text-sm font-normal text-foreground select-none",
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        className={cn(
          "flex h-4 w-4 items-center justify-center rounded border border-border transition-opacity",
          checked ? "bg-inverse-bg text-inverse-fg border-inverse-bg" : "bg-background"
        )}
      >
        {checked && <Check className="h-3 w-3" />}
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
