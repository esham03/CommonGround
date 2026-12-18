"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { isApiError } from "@/lib/api";
import { canEditResource } from "@/lib/permissions";
import { getProject, listProjectMembers } from "@/lib/projects";
import type { Project, ProjectMember } from "@/types/project";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AccessDenied } from "@/components/ui/AccessDenied";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { RoleBadge } from "@/components/ui/RoleBadge";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const projectId = params?.id;

  const [project, setProject] = useState<Project | null>(null);
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState(false);

  const loadProjectDetails = useCallback(async () => {
    if (!projectId) {
      return;
    }
    setIsLoading(true);
    setError(null);
    setIsForbidden(false);

    try {
      const projectData = await getProject(projectId);
      setProject(projectData);

      try {
        const membersData = await listProjectMembers(projectId);
        setMembers(membersData);
      } catch {
        setMembers([]);
      }
    } catch (err) {
      if (isApiError(err)) {
        if (err.status === 403) {
          setIsForbidden(true);
        }
        setError(err.message);
      } else {
        setError("Unable to load project details.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    void loadProjectDetails();
  }, [loadProjectDetails]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Link
          href="/projects"
          className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to Projects
        </Link>

        {isLoading ? (
          <Loading label="Loading project details..." />
        ) : isForbidden ? (
          <AccessDenied
            message={error ?? undefined}
            backHref="/projects"
            backLabel="Back to Projects"
          />
        ) : error ? (
          <ErrorMessage
            title="Could not load project"
            message={error}
            onRetry={() => void loadProjectDetails()}
          />
        ) : !project ? (
          <EmptyState
            title="Project not found"
            description="The requested project could not be found."
          />
        ) : (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-slate-900">
                      {project.name}
                    </h1>
                    <RoleBadge role={project.role} />
                  </div>
                  {project.team_id && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Team:{" "}
                      <Link
                        href={`/teams/${project.team_id}`}
                        className="underline hover:text-slate-800"
                      >
                        {project.team_name || `#${project.team_id}`}
                      </Link>
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-600">
                    {project.description || "No description provided."}
                  </p>
                </div>

                {canEditResource(project.role) && (
                  <span className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                    Edit Permissions Enabled
                  </span>
                )}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Project Members
              </h2>
              {members.length === 0 ? (
                <EmptyState
                  title="No project member list available"
                  description="Project membership details will appear here once returned by the backend."
                />
              ) : (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <ul className="divide-y divide-slate-200">
                    {members.map((member) => (
                      <li
                        key={member.id}
                        className="flex items-center justify-between px-5 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {member.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {member.email}
                          </p>
                        </div>
                        <RoleBadge role={member.role} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
