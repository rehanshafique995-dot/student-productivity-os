import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type AuthErrorPanelProps = {
  title?: string;
  description?: string;
  action?: React.ReactNode;
};

export function AuthFormSkeleton() {
  return (
    <Card className="w-full border-transparent bg-transparent shadow-none">
      <CardContent className="space-y-6 p-6 sm:p-7">
        <div className="space-y-3">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-8 w-48 rounded-2xl" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-[14px]" />
          <Skeleton className="h-12 w-full rounded-[14px]" />
          <Skeleton className="h-12 w-full rounded-[14px]" />
        </div>
        <Skeleton className="h-11 w-full rounded-[12px]" />
      </CardContent>
    </Card>
  );
}

export function AuthErrorPanel({
  title = "Authentication is temporarily unavailable",
  description = "Refresh the page or try again in a moment.",
  action
}: AuthErrorPanelProps) {
  return (
    <Card className="w-full border-transparent bg-transparent shadow-none">
      <CardContent className="space-y-5 p-6 sm:p-7">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
          <svg
            aria-hidden="true"
            className="size-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 8v4.25M12 16h.01"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.9"
            />
            <path
              d="M10.35 4.75h3.3a2 2 0 0 1 1.73 1l4.65 8.06a2 2 0 0 1 0 2l-1.65 2.86a2 2 0 0 1-1.73 1H7.35a2 2 0 0 1-1.73-1l-1.65-2.86a2 2 0 0 1 0-2l4.65-8.06a2 2 0 0 1 1.73-1Z"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </span>
        <div className="space-y-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        {action ?? (
          <Button onClick={() => window.location.reload()}>
            Refresh Page
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
