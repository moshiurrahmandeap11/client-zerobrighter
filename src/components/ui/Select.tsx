"use client";

import React, {
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Label } from "./Label";

export type SelectOption =
  | string
  | {
      value: string;
      label: string;
      icon?: ReactNode;
    };

export interface SelectProps {
  id?: string;
  label?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  size?: "sm" | "md";
  leftIcon?: ReactNode;
  className?: string;
  minWidthClass?: string;
  ariaLabel?: string;
}

const emptySubscribe = () => () => {};

export function Select({
  id,
  label,
  error,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  size = "md",
  leftIcon,
  className,
  minWidthClass,
  ariaLabel,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [coords, setCoords] = useState({
    top: 0,
    left: 0,
    width: 0,
    openUpward: false,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const normalized = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selected = normalized.find((o) => o.value === value);
  const displayLabel = selected?.label || placeholder || "";

  const updatePlacement = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const openUpward = spaceBelow < 240 && spaceAbove > spaceBelow;

    setCoords({
      top: openUpward ? rect.top - 6 : rect.bottom + 6,
      left: rect.left,
      width: Math.max(rect.width, 130),
      openUpward,
    });
  }, []);

  const toggleOpen = () => {
    if (disabled) return;
    if (!open) {
      updatePlacement();
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const handleScrollOrResize = () => updatePlacement();

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
  }, [open, updatePlacement]);

  const heightClass = size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-3.5 text-sm";

  return (
    <div className={cn("w-full", minWidthClass)}>
      {label && (
        <Label htmlFor={id} className="mb-2">
          {label}
        </Label>
      )}
      <button
        id={id}
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel || label}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={toggleOpen}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-border bg-background font-normal text-foreground transition-opacity hover:opacity-80",
          "focus:outline-none focus:ring-1 focus:ring-foreground",
          disabled && "cursor-not-allowed opacity-50",
          heightClass,
          className
        )}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {leftIcon && (
            <span className="shrink-0 text-muted-foreground">{leftIcon}</span>
          )}
          <span
            className={cn(
              "truncate",
              !selected && placeholder && "text-muted-foreground"
            )}
          >
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {error && (
        <p className="mt-1.5 text-xs font-normal text-foreground">{error}</p>
      )}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={menuRef}
                role="listbox"
                initial={{ opacity: 0, y: coords.openUpward ? 4 : -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: coords.openUpward ? 4 : -4 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                style={{
                  position: "fixed",
                  top: coords.top,
                  left: coords.left,
                  width: coords.width,
                  transform: coords.openUpward ? "translateY(-100%)" : undefined,
                }}
                className="z-50 max-h-60 overflow-y-auto rounded-md border border-border bg-background py-1 text-foreground shadow-sm"
              >
                {placeholder && (
                  <button
                    type="button"
                    role="option"
                    aria-selected={value === ""}
                    onClick={() => {
                      onChange("");
                      setOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-sm font-light text-muted-foreground transition-opacity hover:opacity-75"
                  >
                    <span className="truncate">{placeholder}</span>
                    {value === "" && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                )}
                {normalized.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-sm font-normal text-foreground transition-opacity hover:opacity-75"
                    >
                      <span className="flex min-w-0 items-center gap-2 truncate">
                        {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-foreground" />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
