import React from "react";
import type { Role } from "@/types/auth";
import { ROLE_LABELS } from "@/lib/permissions";

const ROLE_STYLES: Record<Role, string> = {
  owner: "bg-slate-900 text-white",
  editor: "bg-blue-100 text-blue-800",
  member: "bg-emerald-100 text-emerald-800",
  viewer: "bg-slate-100 text-slate-700",
};

export function RoleBadge({ role }: { role?: Role }) {
  if (!role) {
    return null;
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${ROLE_STYLES[role]}`}
    >
      {ROLE_LABELS[role]}
    </span>
  );
}
