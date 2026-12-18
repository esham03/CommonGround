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
      className={`flex flex-col items-center justify-center gap-3.5 text-slate-300 ${
        fullScreen ? "liquid-canvas min-h-screen" : "py-12"
      }`}
    >
      <div className="relative flex h-10 w-10 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-sky-500/20 blur-md" />
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-sky-400" />
      </div>
      <p className="text-sm font-medium tracking-wide text-slate-300">
        {label}
      </p>
    </div>
  );
}
