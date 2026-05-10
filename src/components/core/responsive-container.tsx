import * as React from "react";

import { cn } from "@/lib/utils";

type ResponsiveContainerProps = {
  as?: "div" | "section" | "main" | "header";
  size?: "default" | "wide" | "narrow";
  className?: string;
  children: React.ReactNode;
};

const sizeClasses = {
  default: "max-w-7xl",
  wide: "max-w-[90rem]",
  narrow: "max-w-5xl"
} as const;

export function ResponsiveContainer({
  as = "div",
  size = "default",
  className,
  children
}: ResponsiveContainerProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
