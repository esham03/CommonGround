"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { isApiError } from "@/lib/api";
import { listTeams } from "@/lib/teams";
import type { Team } from "@/types/team";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AccessDenied } from "@/components/ui/AccessDenied";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Loading } from "@/components/ui/Loading";
import { RoleBadge } from "@/components/ui/RoleBadge";

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState(false);

  const loadTeams = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setIsForbidden(false);
    try {
      const data = await listTeams();
      setTeams(data);
    } catch (err) {
      if (isApiError(err)) {
        if (err.status === 403) {
          setIsForbidden(true);
        }
        setError(err.message);
      } else {
        setError("Unable to load teams.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTeams();
  }, [loadTeams]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Teams</h1>
            <p className="mt-1 text-sm text-slate-600">
              View and manage your CommonGround teams and memberships.
            </p>
          </div>
          <Link
            href="/teams/create"
            className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Create Team
          </Link>
        </div>

        {isLoading ? (
          <Loading label="Loading teams..." />
        ) : isForbidden ? (
          <AccessDenied message={error ?? undefined} />
        ) : error ? (
          <ErrorMessage
            title="Unable to load teams"
            message={error}
            onRetry={() => void loadTeams()}
          />
        ) : teams.length === 0 ? (
          <EmptyState
            title="No teams found"
            description="You are not a member of any team yet. Create a team to get started."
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-semibold text-slate-900">
                      {team.name}
                    </h2>
                    <RoleBadge role={team.role} />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {team.description || "No description provided."}
                  </p>
                </div>
                <span className="mt-4 text-xs font-medium text-slate-500">
                  View team details →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
