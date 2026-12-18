import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border-white/20 bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] hover:brightness-110 hover:shadow-[0_12px_30px_-6px_rgba(139,92,246,0.55)] focus-visible:ring-sky-400",
  secondary:
    "border-white/15 bg-white/[0.06] text-slate-100 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.11] focus-visible:ring-white/40",
  danger:
    "border-red-400/30 bg-red-500/20 text-red-100 backdrop-blur-md hover:bg-red-500/30 focus-visible:ring-red-400",
  ghost:
    "border-transparent bg-transparent text-slate-300 hover:bg-white/[0.08] hover:text-white focus-visible:ring-white/30",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
