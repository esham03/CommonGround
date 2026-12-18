import React from "react";
import { Button } from "@/components/ui/Button";

export interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-400/25 bg-red-500/10 p-4 text-red-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-red-200">{title}</h3>
          <p className="mt-0.5 text-sm text-red-300/90">{message}</p>
        </div>
        {onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}
