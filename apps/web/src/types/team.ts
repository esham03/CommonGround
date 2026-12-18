import type { Role } from "@/types/auth";

export interface Team {
  id: number;
  name: string;
  description?: string | null;
  role?: Role;
  owner_id?: number;
  created_at?: string;
}

export interface TeamMember {
  id: number;
  user_id: number;
  name: string;
  email: string;
  role: Role;
}

export interface CreateTeamRequest {
  name: string;
  description?: string;
}
