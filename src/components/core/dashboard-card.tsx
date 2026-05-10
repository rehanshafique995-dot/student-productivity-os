"use client";

import { motion } from "motion/react";
import * as React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DashboardCardProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  accent?: "default" | "primary" | "success" | "warning";
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
};

const accentClasses = {
  default: "before:bg-slate-200 dark:before:bg-white/[0.12]",
  primary: "before:bg-[linear-gradient(90deg,#2563EB,#60A5FA,#8B5CF6)]",
  success: "before:bg-emerald-500",
  warning: "before:bg-amber-500"
} as const;

export function DashboardCard({
  title,
  description,
  action,
  icon,
  accent = "default",
  interactive = false,
  className,
  children
}: DashboardCardProps) {
  return (
    <motion.div
      transition={{ duration: 0.18, ease: "easeOut" }}
      whileHover={
        interactive
          ? { y: -4, transition: { duration: 0.18, ease: "easeOut" } }
          : undefined
      }
    >
      <Card
        className={cn(
          "relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1.5",
          accentClasses[accent],
          interactive && "transition-all hover:border-blue-400/30 hover:shadow-[0_30px_80px_-50px_rgba(96,165,250,0.28)] dark:hover:border-[#60A5FA]/35",
          className
        )}
      >
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {icon ? (
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]">
                  {icon}
                </span>
              ) : null}
              <div className="space-y-1">
                <CardTitle>{title}</CardTitle>
                {description ? (
                  <p className="text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                ) : null}
              </div>
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}
