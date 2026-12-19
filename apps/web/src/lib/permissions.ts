import type { Role } from "@/types/auth";

export const ROLE_LABELS: Record<Role, string> = {
  owner: "Owner",
  editor: "Editor",
  member: "Member",
  viewer: "Viewer",
};

/**
 * UI-only permission helpers aligned with backend Role enum
 * (owner, editor, member, viewer).
 *
 * IMPORTANT: Frontend checks do NOT replace server-side RBAC.
 * All mutations must be enforced by the FastAPI backend.
 */
export function canManageTeam(role?: Role): boolean {
  return role === "owner";
}

export function canEditResource(role?: Role): boolean {
  return role === "owner" || role === "editor";
}

export function canCreateProjectInTeam(role?: Role): boolean {
  return role === "owner" || role === "editor" || role === "member";
}
