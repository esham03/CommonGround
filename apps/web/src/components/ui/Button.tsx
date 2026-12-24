import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border-[#8ED4F7]/35 bg-gradient-to-r from-[#58B0E6] via-[#3d98d1] to-[#1B4D2E] text-white shadow-[0_8px_24px_-6px_rgba(88,176,230,0.45)] hover:brightness-110 hover:shadow-[0_12px_30px_-6px_rgba(142,212,247,0.5)] focus-visible:ring-[#8ED4F7]",
  secondary:
    "border-[#D4F0FF]/20 bg-[#D4F0FF]/[0.07] text-[#D4F0FF] backdrop-blur-md hover:border-[#8ED4F7]/35 hover:bg-[#D4F0FF]/[0.13] focus-visible:ring-[#8ED4F7]/50",
  danger:
    "border-[#E11D48]/40 bg-gradient-to-r from-[#E11D48] to-[#8B0022] text-white shadow-[0_8px_24px_-6px_rgba(225,29,72,0.4)] hover:brightness-110 focus-visible:ring-[#E11D48]",
  ghost:
    "border-transparent bg-transparent text-[#8ED4F7] hover:bg-[#D4F0FF]/[0.08] hover:text-[#D4F0FF] focus-visible:ring-[#8ED4F7]/40",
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
      className={`inline-flex items-center justify-center gap-2 rounded-xl border font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b10] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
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
