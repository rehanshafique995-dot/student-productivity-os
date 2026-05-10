import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type LoadingSkeletonProps = {
  variant?: "card" | "list" | "table";
  rows?: number;
  className?: string;
};

export function LoadingSkeleton({
  variant = "card",
  rows = 3,
  className
}: LoadingSkeletonProps) {
  if (variant === "table") {
    return (
      <div className={cn("rounded-[22px] border border-slate-200/75 bg-white/82 p-4 shadow-[0_28px_80px_-56px_rgba(15,23,42,0.42)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.06]", className)}>
        <div className="space-y-3">
          <Skeleton className="h-10 w-full rounded-2xl" />
          {Array.from({ length: rows }).map((_, index) => (
            <div className="grid grid-cols-[1.3fr_0.9fr_0.8fr] gap-3" key={index}>
              <Skeleton className="h-14 w-full rounded-2xl" />
              <Skeleton className="h-14 w-full rounded-2xl" />
              <Skeleton className="h-14 w-full rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className={cn("space-y-3", className)}>
        {Array.from({ length: rows }).map((_, index) => (
          <div
            className="rounded-[22px] border border-slate-200/75 bg-white/82 p-4 shadow-[0_28px_80px_-56px_rgba(15,23,42,0.42)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.06]"
            key={index}
          >
            <div className="flex items-start gap-3">
              <Skeleton className="size-11 rounded-2xl" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("rounded-[22px] border border-slate-200/75 bg-white/82 p-5 shadow-[0_28px_80px_-56px_rgba(15,23,42,0.42)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.06]", className)}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-36 rounded-2xl" />
          </div>
          <Skeleton className="size-11 rounded-2xl" />
        </div>
        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton className="h-4 w-full" key={index} />
        ))}
      </div>
    </div>
  );
}
