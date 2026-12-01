import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./Label";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, className, disabled, id, rows = 4, ...props }, ref) {
    return (
      <div className="w-full">
        {label && (
          <Label htmlFor={id} className="mb-2">
            {label}
          </Label>
        )}
        <textarea
          id={id}
          ref={ref}
          rows={rows}
          disabled={disabled}
          className={cn(
            "w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-1 focus:ring-foreground",
            disabled && "cursor-not-allowed opacity-50",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs font-normal text-foreground">{error}</p>
        )}
      </div>
    );
  }
);
