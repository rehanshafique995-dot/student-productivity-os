"use client";

import Link from "next/link";
import { motion } from "motion/react";
import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: string;
  description?: string;
  trend?: string;
  tone?: "default" | "success" | "warning" | "danger";
  icon?: React.ReactNode;
  href?: string;
  className?: string;
};

const toneClasses = {
  default: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]",
  success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-[#86EFAC]",
  warning: "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-[#FDE68A]",
  danger: "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-[#FDA4AF]"
} as const;

export function StatCard({
  title,
  value,
  description,
  trend,
  tone = "default",
  icon,
  href,
  className
}: StatCardProps) {
  const card = (
    <motion.div
      transition={{ duration: 0.16, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <Card
        className={cn(
          "h-full transition-all duration-200 hover:border-blue-400/30 hover:shadow-[0_30px_80px_-50px_rgba(96,165,250,0.28)] dark:hover:border-[#60A5FA]/35",
          className
        )}
      >
        <CardContent className="flex h-full flex-col gap-6 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="font-mono text-3xl font-semibold tracking-tight text-foreground">
                {value}
              </p>
            </div>
            {icon ? (
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-2xl border",
                  toneClasses[tone]
                )}
              >
                {icon}
              </span>
            ) : null}
          </div>
          <div className="space-y-1">
            {trend ? (
              <p className="text-sm font-semibold text-foreground">{trend}</p>
            ) : null}
            {description ? (
              <p className="text-sm leading-6 text-muted-foreground">{description}</p>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (!href) {
    return card;
  }

  return (
    <Link className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" href={href}>
      {card}
    </Link>
  );
}
