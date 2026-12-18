"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { isApiError } from "@/lib/api";
import { canCreateProjectInTeam, canManageTeam } from "@/lib/permissions";
import { getTeam, listTeamMembers } from "@/lib/teams";
import type { Team, TeamMember } from "@/types/team";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AccessDenied } from "@/components/ui/AccessDenied";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { RoleBadge } from "@/components/ui/RoleBadge";

export default function TeamDetailPage() {
  const params = useParams<{ id: string }>();
  const teamId = params?.id;

  const [team, setTeam] = useState<Team | null>(null);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState(false);

  const loadTeamDetails = useCallback(async () => {
    if (!teamId) {
      return;
    }
    setIsLoading(true);
    setError(null);
    setIsForbidden(false);

    try {
      const teamData = await getTeam(teamId);
      setTeam(teamData);

      try {
        const membersData = await listTeamMembers(teamId);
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
        setError("Unable to load team details.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    void loadTeamDetails();
  }, [loadTeamDetails]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Link
          href="/teams"
          className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to Teams
        </Link>

        {isLoading ? (
          <Loading label="Loading team details..." />
        ) : isForbidden ? (
          <AccessDenied
            message={error ?? undefined}
            backHref="/teams"
            backLabel="Back to Teams"
          />
        ) : error ? (
          <ErrorMessage
            title="Could not load team"
            message={error}
            onRetry={() => void loadTeamDetails()}
          />
        ) : !team ? (
          <EmptyState
            title="Team not found"
            description="The requested team could not be found."
          />
        ) : (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-slate-900">
                      {team.name}
                    </h1>
                    <RoleBadge role={team.role} />
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {team.description || "No description provided."}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {canCreateProjectInTeam(team.role) && (
                    <Link
                      href={`/projects/create?teamId=${team.id}`}
                      className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                    >
                      New Project
                    </Link>
                  )}
                  {canManageTeam(team.role) && (
                    <span className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
                      Owner Controls Enabled
                    </span>
                  )}
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">Members</h2>
              {members.length === 0 ? (
                <EmptyState
                  title="No member list available"
                  description="Team membership details will appear here once returned by the backend."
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
