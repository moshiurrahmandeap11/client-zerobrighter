import React, { forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./Label";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, leftIcon, rightIcon, className, disabled, id, ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <Label htmlFor={id} className="mb-2">
          {label}
        </Label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          ref={ref}
          disabled={disabled}
          className={cn(
            "h-11 w-full rounded-md border border-border bg-background px-3.5 text-sm font-normal text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-1 focus:ring-foreground",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            disabled && "cursor-not-allowed opacity-50",
            className
          )}
          {...props}
        />
        {rightIcon && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-normal text-foreground">{error}</p>
      )}
    </div>
  );
});
