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
        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8ED4F7]/25 bg-[#D4F0FF]/[0.07] px-3 py-1 text-xs font-medium text-[#D4F0FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F8F2D]" />
                <span>CommonGround Workspace</span>
              </div>
              <h1
                className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
              >
                Welcome back{user ? `, ${user.name}` : ""}
              </h1>
              <p className="mt-1.5 text-sm text-slate-400">
                Manage your CommonGround teams and projects from your workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/teams/create"
                className="inline-flex items-center rounded-xl border border-[#D4F0FF]/20 bg-[#D4F0FF]/[0.07] px-4 py-2.5 text-sm font-medium text-[#D4F0FF] backdrop-blur-md transition-all hover:border-[#8ED4F7]/40 hover:bg-[#D4F0FF]/[0.13]"
              >
                New Team
              </Link>
              <Link
                href="/projects/create"
                className="inline-flex items-center rounded-xl border border-[#8ED4F7]/35 bg-gradient-to-r from-[#58B0E6] via-[#3d98d1] to-[#1B4D2E] px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(88,176,230,0.45)] transition-all hover:brightness-110"
              >
                New Project
              </Link>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Teams Overview */}
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-semibold text-white">Teams</h2>
              <Link
                href="/teams"
                className="text-xs font-medium text-[#8ED4F7] transition-colors hover:text-[#D4F0FF]"
              >
                View all →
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
                      className="text-sm font-medium text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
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
                    className="inline-flex items-center rounded-xl border border-white/20 bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] hover:brightness-110"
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
                      className="glass-card glass-card-interactive flex items-center justify-between rounded-2xl p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {team.name}
                        </p>
                        {team.description && (
                          <p className="mt-0.5 truncate text-xs text-slate-400">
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
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-semibold text-white">Projects</h2>
              <Link
                href="/projects"
                className="text-xs font-medium text-[#8ED4F7] transition-colors hover:text-[#D4F0FF]"
              >
                View all →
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
                      className="text-sm font-medium text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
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
                    className="inline-flex items-center rounded-xl border border-white/20 bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] hover:brightness-110"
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
                      className="glass-card glass-card-interactive flex items-center justify-between rounded-2xl p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">
                          {project.name}
                        </p>
                        {project.description && (
                          <p className="mt-0.5 truncate text-xs text-slate-400">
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
