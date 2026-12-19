import type { Role } from "@/types/auth";

export interface Project {
  id: number;
  name: string;
  description?: string | null;
  team_id: number;
  team_name?: string;
  role?: Role;
  created_at?: string;
}

export interface ProjectMember {
  id: number;
  user_id: number;
  name: string;
  email: string;
  role: Role;
}

export interface CreateProjectRequest {
  name: string;
  description?: string;
  team_id: number;
}
