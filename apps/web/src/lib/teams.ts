import { apiClient } from "@/lib/api";
import type { CreateTeamRequest, Team, TeamMember } from "@/types/team";

/**
 * Proposed Team API client.
 * NOTE: Backend endpoints (/teams, /teams/{id}, /teams/{id}/members) are not yet
 * implemented in apps/api and await Person B implementation.
 */
export async function listTeams(): Promise<Team[]> {
  const response = await apiClient.get<Team[]>("/teams");
  return response.data;
}

export async function createTeam(payload: CreateTeamRequest): Promise<Team> {
  const response = await apiClient.post<Team>("/teams", payload);
  return response.data;
}

export async function getTeam(teamId: number | string): Promise<Team> {
  const response = await apiClient.get<Team>(`/teams/${teamId}`);
  return response.data;
}

export async function listTeamMembers(
  teamId: number | string
): Promise<TeamMember[]> {
  const response = await apiClient.get<TeamMember[]>(
    `/teams/${teamId}/members`
  );
  return response.data;
}
