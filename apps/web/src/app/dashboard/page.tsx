"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { isApiError } from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { listProjects } from "@/lib/projects";
import { listTeams } from "@/lib/teams";
import type { Project } from "@/types/project";
import type { Team } from "@/types/team";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { RoleBadge } from "@/components/ui/RoleBadge";

interface ResourceState<T> {
  items: T[];
  isLoading: boolean;
  error: string | null;
  unavailable: boolean;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [teamsState, setTeamsState] = useState<ResourceState<Team>>({
    items: [],
    isLoading: true,
    error: null,
    unavailable: false,
  });
  const [projectsState, setProjectsState] = useState<ResourceState<Project>>({
    items: [],
    isLoading: true,
    error: null,
    unavailable: false,
  });

  const loadOverview = useCallback(async () => {
    setTeamsState((prev) => ({ ...prev, isLoading: true, error: null }));
    setProjectsState((prev) => ({ ...prev, isLoading: true, error: null }));

    const [teamsResult, projectsResult] = await Promise.allSettled([
      listTeams(),
      listProjects(),
    ]);

    if (teamsResult.status === "fulfilled") {
      setTeamsState({
        items: teamsResult.value,
        isLoading: false,
        error: null,
        unavailable: false,
      });
    } else {
      const err = teamsResult.reason;
      const isMissingEndpoint =
        isApiError(err) && (err.status === 404 || err.status === 0);
      setTeamsState({
        items: [],
        isLoading: false,
        error: isApiError(err)
          ? err.message
          : "Unable to load teams from backend.",
        unavailable: isMissingEndpoint,
      });
    }

    if (projectsResult.status === "fulfilled") {
      setProjectsState({
        items: projectsResult.value,
        isLoading: false,
        error: null,
        unavailable: false,
      });
    } else {
      const err = projectsResult.reason;
      const isMissingEndpoint =
        isApiError(err) && (err.status === 404 || err.status === 0);
      setProjectsState({
        items: [],
        isLoading: false,
        error: isApiError(err)
          ? err.message
          : "Unable to load projects from backend.",
        unavailable: isMissingEndpoint,
      });
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome back{user ? `, ${user.name}` : ""}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Manage your CommonGround teams and projects from your workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/teams/create"
                className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                New Team
              </Link>
              <Link
                href="/projects/create"
                className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                New Project
              </Link>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Teams Overview */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Teams</h2>
              <Link
                href="/teams"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                View all
              </Link>
            </div>

            {teamsState.isLoading ? (
              <Loading label="Loading teams..." />
            ) : teamsState.error ? (
              teamsState.unavailable ? (
                <EmptyState
                  title="Teams API unavailable"
                  description={teamsState.error}
                  action={
                    <Link
                      href="/teams"
                      className="text-sm font-medium text-slate-900 underline"
                    >
                      Open Teams workspace
                    </Link>
                  }
                />
              ) : (
                <ErrorMessage
                  title="Could not load teams"
                  message={teamsState.error}
                  onRetry={() => void loadOverview()}
                />
              )
            ) : teamsState.items.length === 0 ? (
              <EmptyState
                title="No teams yet"
                description="Create a team to organize collaborators and projects."
                action={
                  <Link
                    href="/teams/create"
                    className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Create Team
                  </Link>
                }
              />
            ) : (
              <ul className="space-y-3">
                {teamsState.items.slice(0, 5).map((team) => (
                  <li key={team.id}>
                    <Link
                      href={`/teams/${team.id}`}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {team.name}
                        </p>
                        {team.description && (
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {team.description}
                          </p>
                        )}
                      </div>
                      <RoleBadge role={team.role} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Projects Overview */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Projects
              </h2>
              <Link
                href="/projects"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                View all
              </Link>
            </div>

            {projectsState.isLoading ? (
              <Loading label="Loading projects..." />
            ) : projectsState.error ? (
              projectsState.unavailable ? (
                <EmptyState
                  title="Projects API unavailable"
                  description={projectsState.error}
                  action={
                    <Link
                      href="/projects"
                      className="text-sm font-medium text-slate-900 underline"
                    >
                      Open Projects workspace
                    </Link>
                  }
                />
              ) : (
                <ErrorMessage
                  title="Could not load projects"
                  message={projectsState.error}
                  onRetry={() => void loadOverview()}
                />
              )
            ) : projectsState.items.length === 0 ? (
              <EmptyState
                title="No projects yet"
                description="Create a project inside a team to begin collaborating."
                action={
                  <Link
                    href="/projects/create"
                    className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                  >
                    Create Project
                  </Link>
                }
              />
            ) : (
              <ul className="space-y-3">
                {projectsState.items.slice(0, 5).map((project) => (
                  <li key={project.id}>
                    <Link
                      href={`/projects/${project.id}`}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {project.name}
                        </p>
                        {project.description && (
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {project.description}
                          </p>
                        )}
                      </div>
                      <RoleBadge role={project.role} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
