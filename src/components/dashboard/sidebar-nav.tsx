"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  dashboardNavItems,
  isDashboardRouteActive
} from "@/lib/dashboard-navigation";
import { cn } from "@/lib/utils";

type SidebarNavProps = {
  onNavigate?: () => void;
};

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard navigation" className="space-y-1.5 pb-1">
      {dashboardNavItems.map((item) => {
        const isActive = isDashboardRouteActive(pathname, item.href);

        return (
          <Link
            className={cn(
              "group flex items-start gap-3 rounded-[16px] border px-3.5 py-2.5 text-sm text-[#F8FAFC] transition-all duration-150 ease-out",
              isActive
                ? "border-[#60A5FA]/25 bg-white/[0.14] shadow-[0_20px_40px_-28px_rgba(0,0,0,0.58)]"
                : "border-transparent hover:border-white/[0.12] hover:bg-white/[0.08]"
            )}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            <span
              className={cn(
                "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-2xl transition-colors",
                isActive
                  ? "bg-[linear-gradient(135deg,#60A5FA,#8B5CF6)] text-[#F8FAFC] shadow-[0_16px_34px_-22px_rgba(96,165,250,0.86)]"
                  : "bg-white/[0.08] text-[#F8FAFC] group-hover:bg-white/[0.12]"
              )}
            >
              {item.icon}
            </span>
            <span className="min-w-0 space-y-1">
              <span className="block font-semibold tracking-tight text-[#F8FAFC] drop-shadow-sm">
                {item.title}
              </span>
              <span
                className={cn(
                  "block text-xs leading-5",
                  isActive ? "text-[#E2E8F0]" : "text-[#CBD5E1] group-hover:text-[#E2E8F0]"
                )}
              >
                {item.description}
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
