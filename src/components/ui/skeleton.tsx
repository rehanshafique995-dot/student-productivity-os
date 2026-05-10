import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-[14px] bg-slate-200/80 dark:bg-white/[0.08]",
        className
      )}
      {...props}
    />
  );
}
