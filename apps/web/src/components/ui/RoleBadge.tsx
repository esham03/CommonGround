import React from "react";
import type { Role } from "@/types/auth";
import { ROLE_LABELS } from "@/lib/permissions";

const ROLE_STYLES: Record<Role, string> = {
  owner:
    "border-sky-400/35 bg-gradient-to-r from-sky-500/25 to-violet-500/25 text-sky-200",
  editor: "border-cyan-400/30 bg-cyan-500/15 text-cyan-200",
  member: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
  viewer: "border-white/15 bg-white/[0.07] text-slate-300",
};

export function RoleBadge({ role }: { role?: Role }) {
  if (!role) {
    return null;
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm ${ROLE_STYLES[role]}`}
    >
      {ROLE_LABELS[role]}
    </span>
  );
}
