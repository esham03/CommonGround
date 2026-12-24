"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { isApiError } from "@/lib/api";
import { listProjects } from "@/lib/projects";
import type { Project } from "@/types/project";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AccessDenied } from "@/components/ui/AccessDenied";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { RoleBadge } from "@/components/ui/RoleBadge";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState(false);

  const loadProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setIsForbidden(false);
    try {
      const data = await listProjects();
      setProjects(data);
    } catch (err) {
      if (isApiError(err)) {
        if (err.status === 403) {
          setIsForbidden(true);
        }
        setError(err.message);
      } else {
        setError("Unable to load projects.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="glass-panel flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1
              className="text-2xl font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
            >
              Projects
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse and manage your team projects.
            </p>
          </div>
          <Link
            href="/projects/create"
            className="inline-flex items-center justify-center rounded-xl border border-[#8ED4F7]/35 bg-gradient-to-r from-[#58B0E6] via-[#3d98d1] to-[#1B4D2E] px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(88,176,230,0.45)] transition-all hover:brightness-110"
          >
            Create Project
          </Link>
        </div>

        {isLoading ? (
          <Loading label="Loading projects..." />
        ) : isForbidden ? (
          <AccessDenied message={error ?? undefined} />
        ) : error ? (
          <ErrorMessage
            title="Unable to load projects"
            message={error}
            onRetry={() => void loadProjects()}
          />
        ) : projects.length === 0 ? (
          <EmptyState
            title="No projects found"
            description="Create a project inside one of your teams to start collaborating."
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="glass-card glass-card-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-semibold text-white">
                      {project.name}
                    </h2>
                    <RoleBadge role={project.role} />
                  </div>
                  {project.team_name && (
                    <p className="mt-1 text-xs font-medium text-[#8ED4F7]/90">
                      Team: {project.team_name}
                    </p>
                  )}
                  <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                    {project.description || "No description provided."}
                  </p>
                </div>
                <span className="mt-4 text-xs font-medium text-[#8ED4F7]">
                  View project details →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
