import React from "react";

export interface LoadingProps {
  label?: string;
  fullScreen?: boolean;
}

export function Loading({
  label = "Loading...",
  fullScreen = false,
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3.5 text-[#D4F0FF] ${
        fullScreen ? "liquid-canvas min-h-screen" : "py-12"
      }`}
    >
      <div className="relative flex h-10 w-10 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-[#58B0E6]/25 blur-md" />
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4F0FF]/20 border-t-[#58B0E6]" />
      </div>
      <p className="text-sm font-medium tracking-wide text-[#D4F0FF]/85">
        {label}
      </p>
    </div>
  );
}
