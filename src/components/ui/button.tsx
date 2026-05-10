import * as React from "react";

import { cn } from "@/lib/utils";

const variantClasses = {
  primary:
    "bg-[linear-gradient(135deg,#2563EB_0%,#60A5FA_45%,#8B5CF6_100%)] text-white shadow-[0_24px_48px_-24px_rgba(96,165,250,0.82)] hover:-translate-y-0.5 hover:shadow-[0_28px_64px_-24px_rgba(139,92,246,0.58)]",
  secondary:
    "border border-cyan-500/20 bg-cyan-500/10 text-cyan-700 hover:-translate-y-0.5 hover:bg-cyan-500/15 dark:text-[#BAE6FD]",
  outline:
    "border border-slate-200/80 bg-white/72 text-slate-950 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.36)] backdrop-blur-xl hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-white dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1]",
  ghost:
    "bg-transparent text-foreground shadow-none hover:bg-blue-500/10 hover:text-slate-950 dark:hover:bg-white/[0.08] dark:hover:text-white",
  destructive:
    "bg-destructive text-destructive-foreground shadow-[0_18px_35px_-24px_rgba(231,111,103,0.9)] hover:-translate-y-0.5 hover:bg-destructive/90"
} as const;

const sizeClasses = {
  default: "h-11 px-4 py-2",
  sm: "h-9 rounded-xl px-3 text-sm",
  lg: "h-12 rounded-2xl px-6 text-base",
  icon: "size-10 px-0"
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "default", type = "button", ...props },
    ref
  ) => {
    return (
      <button
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-2 rounded-[12px] text-sm font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-offset-[#050816]",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        ref={ref}
        type={type}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
