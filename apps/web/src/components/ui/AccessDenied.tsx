import React from "react";
import Link from "next/link";

export interface AccessDeniedProps {
  title?: string;
  message?: string;
  backHref?: string;
  backLabel?: string;
}

export function AccessDenied({
  title = "Access Denied",
  message = "You do not have permission to view or modify this resource.",
  backHref = "/dashboard",
  backLabel = "Back to Dashboard",
}: AccessDeniedProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-6 text-amber-100 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <h2 className="text-lg font-semibold text-amber-200">{title}</h2>
      <p className="mt-1 text-sm text-amber-200/80">{message}</p>
      <div className="mt-4">
        <Link
          href={backHref}
          className="inline-flex items-center rounded-xl border border-amber-300/30 bg-white/[0.08] px-4 py-2 text-sm font-medium text-amber-100 transition-colors hover:bg-white/[0.14]"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
