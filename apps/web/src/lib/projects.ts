import { apiClient } from "@/lib/api";
import type {
  CreateProjectRequest,
  Project,
  ProjectMember,
} from "@/types/project";

/**
 * Proposed Project API client.
 * NOTE: Backend endpoints (/projects, /projects/{id}) are not yet
 * implemented in apps/api and await Person B implementation.
 */
export async function listProjects(): Promise<Project[]> {
  const response = await apiClient.get<Project[]>("/projects");
  return response.data;
}

export async function createProject(
  payload: CreateProjectRequest
): Promise<Project> {
  const response = await apiClient.post<Project>("/projects", payload);
  return response.data;
}

export async function getProject(projectId: number | string): Promise<Project> {
  const response = await apiClient.get<Project>(`/projects/${projectId}`);
  return response.data;
}

export async function listProjectMembers(
  projectId: number | string
): Promise<ProjectMember[]> {
  const response = await apiClient.get<ProjectMember[]>(
    `/projects/${projectId}/members`
  );
  return response.data;
}
