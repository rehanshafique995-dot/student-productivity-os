import Link from "next/link";

import { cn } from "@/lib/utils";

type AppLogoProps = {
  className?: string;
  href?: string;
  compact?: boolean;
  tone?: "default" | "inverse";
};

export function AppLogo({
  className,
  href = "/",
  compact = false,
  tone = "default"
}: AppLogoProps) {
  const textTone =
    tone === "inverse" ? "text-[#F8FAFC] drop-shadow-sm" : "text-foreground";
  const subTone =
    tone === "inverse" ? "text-[#E2E8F0]" : "text-muted-foreground";

  return (
    <Link
      className={cn("inline-flex items-center gap-3", className)}
      href={href}
    >
      <span className="relative inline-flex size-11 items-center justify-center overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--purple-accent),#38BDF8)] shadow-[0_18px_34px_-22px_rgba(96,165,250,0.95)]">
        <span className="absolute inset-[1px] rounded-[15px] bg-[linear-gradient(180deg,rgba(255,255,255,0.28),rgba(255,255,255,0.05))]" />
        <svg
          aria-hidden="true"
          className="relative size-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M6.5 6.75h11M6.5 11.25h11M6.5 15.75h6.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M17.75 16.25 19 17.5l2.5-3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </span>
      {compact ? null : (
        <span className="flex flex-col">
          <span className={cn("font-heading text-base font-semibold", textTone)}>
            Student Productivity OS
          </span>
          <span className={cn("text-xs font-medium tracking-[0.14em] uppercase", subTone)}>
            Academic Command Center
          </span>
        </span>
      )}
    </Link>
  );
}
