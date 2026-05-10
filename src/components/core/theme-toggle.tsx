"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
  const label = mounted
    ? nextTheme === "dark"
      ? "Switch to dark mode"
      : "Switch to light mode"
    : "Toggle theme";

  return (
    <Button
      aria-label={label}
      className={className}
      onClick={() => setTheme(nextTheme)}
      size="icon"
      variant="outline"
    >
      <AnimatePresence mode="wait">
        <motion.span
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          className="inline-flex"
          exit={{ opacity: 0, rotate: -20, scale: 0.88 }}
          initial={{ opacity: 0, rotate: 20, scale: 0.88 }}
          key={mounted ? resolvedTheme : "loading"}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          {mounted && resolvedTheme === "dark" ? <MoonIcon /> : <SunIcon />}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{label}</span>
    </Button>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[18px]"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" fill="currentColor" r="4" />
      <path
        d="M12 2.75v2.5M12 18.75v2.5M21.25 12h-2.5M5.25 12h-2.5M18.54 5.46l-1.77 1.77M7.23 16.77l-1.77 1.77M18.54 18.54l-1.77-1.77M7.23 7.23 5.46 5.46"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[18px]"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z"
        fill="currentColor"
      />
    </svg>
  );
}
