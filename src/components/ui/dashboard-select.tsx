"use client";

import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type DashboardSelectOption = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
};

type DashboardSelectProps = {
  name: string;
  options: DashboardSelectOption[];
  value: string;
  id?: string;
  disabled?: boolean;
  hasError?: boolean;
  placeholder?: string;
  onValueChange?: (value: string) => void;
};

export function DashboardSelect({
  name,
  options,
  value,
  id,
  disabled = false,
  hasError = false,
  placeholder = "Select an option",
  onValueChange
}: DashboardSelectProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const selectedOption = options.find((option) => option.value === selectedValue);
  const displayLabel = selectedOption?.label ?? placeholder;

  const chooseOption = (nextValue: string) => {
    setSelectedValue(nextValue);
    onValueChange?.(nextValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <input name={name} type="hidden" value={selectedValue} />
      <button
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={cn(
          "flex h-11 w-full items-center justify-between gap-3 rounded-[16px] border border-slate-200/80 bg-white/72 px-3.5 text-left text-sm font-semibold text-slate-950 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.36)] backdrop-blur-xl outline-none transition-all duration-150 hover:border-blue-400/45 hover:bg-white focus:border-blue-500/50 focus:ring-2 focus:ring-[#2563EB]/20 dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1] dark:focus:border-[#60A5FA]/55 dark:focus:ring-[#60A5FA]/20",
          hasError &&
            "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
        )}
        disabled={disabled}
        id={triggerId}
        onClick={() => setIsOpen((current) => !current)}
        ref={triggerRef}
        type="button"
      >
        <span className="min-w-0 truncate">{displayLabel}</span>
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white/70 text-slate-500 transition-transform duration-150 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#CBD5E1]",
            isOpen && "rotate-180"
          )}
        >
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
            <path
              d="m7 10 5 5 5-5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </span>
      </button>

      {isOpen ? (
        <div
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-hidden rounded-[20px] border border-slate-200/80 bg-white/95 p-1.5 shadow-[0_28px_80px_-42px_rgba(15,23,42,0.5)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-[#07111F]/95 dark:shadow-[0_34px_100px_-54px_rgba(0,0,0,0.95)]"
          id={listboxId}
          role="listbox"
        >
          <div className="max-h-64 space-y-1 overflow-y-auto pr-1 [scrollbar-color:rgba(148,163,184,0.55)_transparent] [scrollbar-width:thin]">
            {options.map((option) => {
              const isSelected = option.value === selectedValue;

              return (
                <button
                  aria-selected={isSelected}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 rounded-[15px] px-3 py-2.5 text-left text-sm transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-45",
                    isSelected
                      ? "bg-[linear-gradient(135deg,rgba(37,99,235,0.13),rgba(139,92,246,0.14))] text-blue-700 ring-1 ring-blue-500/20 dark:bg-white/[0.1] dark:text-[#BFDBFE] dark:ring-white/[0.1]"
                      : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950 dark:text-[#CBD5E1] dark:hover:bg-white/[0.08] dark:hover:text-white"
                  )}
                  disabled={option.disabled}
                  key={`${option.value}-${option.label}`}
                  onClick={() => chooseOption(option.value)}
                  role="option"
                  type="button"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{option.label}</span>
                    {option.description ? (
                      <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-[#94A3B8]">
                        {option.description}
                      </span>
                    ) : null}
                  </span>
                  {isSelected ? (
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white dark:bg-[#60A5FA] dark:text-[#050816]">
                      <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 24 24">
                        <path
                          d="m5.75 12.5 4 4 8.5-9"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.2"
                        />
                      </svg>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
