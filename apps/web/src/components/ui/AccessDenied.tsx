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
      className="rounded-2xl border border-[#E11D48]/35 bg-[#8B0022]/25 p-6 text-[#D4F0FF] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      <h2 className="text-lg font-semibold text-rose-200">{title}</h2>
      <p className="mt-1 text-sm text-rose-100/85">{message}</p>
      <div className="mt-4">
        <Link
          href={backHref}
          className="inline-flex items-center rounded-xl border border-[#8ED4F7]/30 bg-[#D4F0FF]/10 px-4 py-2 text-sm font-medium text-[#D4F0FF] transition-colors hover:bg-[#D4F0FF]/20"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
