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
      className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-950"
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-amber-800">{message}</p>
      <div className="mt-4">
        <Link
          href={backHref}
          className="inline-flex items-center rounded-md border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-900 hover:bg-amber-100"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
