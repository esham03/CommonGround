import React from "react";
import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ApiError } from "@/lib/api";
import { AuthProvider } from "@/lib/AuthContext";
import TeamsPage from "@/app/teams/page";
import CreateTeamPage from "@/app/teams/create/page";
import ProjectsPage from "@/app/projects/page";
import CreateProjectPage from "@/app/projects/create/page";

const replaceMock = vi.fn();
const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: replaceMock,
    push: pushMock,
  }),
  usePathname: () => "/teams",
  useSearchParams: () => ({
    get: () => null,
  }),
}));

vi.mock("@/lib/auth", () => ({
  registerUser: vi.fn(),
  loginUser: vi.fn(),
  fetchCurrentUser: vi.fn().mockResolvedValue({
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    is_active: true,
  }),
  logoutUser: vi.fn(),
  getAuthToken: () => "valid-token",
  isTokenExpired: () => false,
}));

const listTeamsMock = vi.fn();
const createTeamMock = vi.fn();

vi.mock("@/lib/teams", () => ({
  listTeams: (...args: unknown[]) => listTeamsMock(...args),
  createTeam: (...args: unknown[]) => createTeamMock(...args),
}));

const listProjectsMock = vi.fn();
const createProjectMock = vi.fn();

vi.mock("@/lib/projects", () => ({
  listProjects: (...args: unknown[]) => listProjectsMock(...args),
  createProject: (...args: unknown[]) => createProjectMock(...args),
}));

describe("Teams & Projects UI", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders team list with role badge", async () => {
    listTeamsMock.mockResolvedValueOnce([
      { id: 10, name: "Core AI", description: "Alignment team", role: "owner" },
    ]);

    render(
      <AuthProvider>
        <TeamsPage />
      </AuthProvider>
    );

    expect(await screen.findByText("Core AI")).toBeInTheDocument();
    expect(screen.getByText("Owner")).toBeInTheDocument();
  });

  it("renders Access Denied on HTTP 403 for teams", async () => {
    listTeamsMock.mockRejectedValueOnce(
      new ApiError("Forbidden", 403, "FORBIDDEN")
    );

    render(
      <AuthProvider>
        <TeamsPage />
      </AuthProvider>
    );

    expect(await screen.findByText("Access Denied")).toBeInTheDocument();
  });

  it("validates team creation form and submits valid team", async () => {
    createTeamMock.mockResolvedValueOnce({
      id: 11,
      name: "Platform",
      description: "Infra",
    });

    render(
      <AuthProvider>
        <CreateTeamPage />
      </AuthProvider>
    );

    fireEvent.click(await screen.findByRole("button", { name: /create team/i }));
    expect(await screen.findByText("Team name is required.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/team name/i), {
      target: { value: "Platform" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create team/i }));

    await waitFor(() => {
      expect(createTeamMock).toHaveBeenCalledWith({
        name: "Platform",
        description: undefined,
      });
      expect(pushMock).toHaveBeenCalledWith("/teams/11");
    });
  });

  it("renders project list and handles project creation form", async () => {
    listProjectsMock.mockResolvedValueOnce([
      {
        id: 21,
        name: "Phase 1",
        team_id: 10,
        team_name: "Core AI",
        role: "editor",
      },
    ]);

    render(
      <AuthProvider>
        <ProjectsPage />
      </AuthProvider>
    );

    expect(await screen.findByText("Phase 1")).toBeInTheDocument();
    expect(screen.getByText("Editor")).toBeInTheDocument();

    listTeamsMock.mockResolvedValueOnce([
      { id: 10, name: "Core AI", role: "owner" },
    ]);
    createProjectMock.mockResolvedValueOnce({
      id: 22,
      name: "New Project",
      team_id: 10,
    });

    render(
      <AuthProvider>
        <CreateProjectPage />
      </AuthProvider>
    );

    fireEvent.change(await screen.findByLabelText(/project name/i), {
      target: { value: "New Project" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create project/i }));

    await waitFor(() => {
      expect(createProjectMock).toHaveBeenCalledWith({
        name: "New Project",
        description: undefined,
        team_id: 10,
      });
      expect(pushMock).toHaveBeenCalledWith("/projects/22");
    });
  });
});
