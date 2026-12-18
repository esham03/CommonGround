import React from "react";
import type { Role } from "@/types/auth";
import { ROLE_LABELS } from "@/lib/permissions";

const ROLE_STYLES: Record<Role, string> = {
  owner:
    "border-[#E11D48]/45 bg-gradient-to-r from-[#E11D48]/25 to-[#8B0022]/35 text-rose-100",
  editor:
    "border-[#58B0E6]/40 bg-[#58B0E6]/20 text-[#D4F0FF]",
  member:
    "border-[#4F8F2D]/45 bg-[#1B4D2E]/50 text-emerald-100",
  viewer:
    "border-[#8ED4F7]/25 bg-[#D4F0FF]/10 text-[#8ED4F7]",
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
