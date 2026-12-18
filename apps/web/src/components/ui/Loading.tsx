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
      className={`flex flex-col items-center justify-center gap-3 text-slate-600 ${
        fullScreen ? "min-h-screen bg-slate-50" : "py-12"
      }`}
    >
      <div className="h-8 w-8 animate-spin rounded-full border-3 border-slate-300 border-t-slate-900" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
