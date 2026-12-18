"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { isApiError } from "@/lib/api";
import { createProject } from "@/lib/projects";
import { listTeams } from "@/lib/teams";
import type { Team } from "@/types/team";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";

interface ProjectFormErrors {
  name?: string;
  teamId?: string;
}

function CreateProjectFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTeamId = searchParams.get("teamId") ?? "";

  const [teams, setTeams] = useState<Team[]>([]);
  const [teamsLoading, setTeamsLoading] = useState(true);
  const [teamsError, setTeamsError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [teamId, setTeamId] = useState(initialTeamId);
  const [description, setDescription] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ProjectFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadTeams = useCallback(async () => {
    setTeamsLoading(true);
    setTeamsError(null);
    try {
      const data = await listTeams();
      setTeams(data);
      if (!initialTeamId && data.length > 0) {
        setTeamId(String(data[0].id));
      }
    } catch (err) {
      setTeamsError(
        isApiError(err) ? err.message : "Unable to load teams for selection."
      );
    } finally {
      setTeamsLoading(false);
    }
  }, [initialTeamId]);

  useEffect(() => {
    void loadTeams();
  }, [loadTeams]);

  const validate = (): boolean => {
    const errors: ProjectFormErrors = {};
    const trimmedName = name.trim();

    if (!trimmedName) {
      errors.name = "Project name is required.";
    } else if (trimmedName.length < 2) {
      errors.name = "Project name must be at least 2 characters.";
    } else if (trimmedName.length > 100) {
      errors.name = "Project name must be 100 characters or fewer.";
    }

    if (!teamId || Number.isNaN(Number(teamId))) {
      errors.teamId = "Please select a team.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await createProject({
        name: name.trim(),
        description: description.trim() || undefined,
        team_id: Number(teamId),
      });
      setSuccessMessage(`Project "${created.name}" created successfully.`);
      router.push(`/projects/${created.id}`);
    } catch (err) {
      if (isApiError(err)) {
        setSubmitError(err.message);
      } else {
        setSubmitError("Unable to create project. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-xl space-y-6">
        <div>
          <Link
            href="/projects"
            className="text-sm font-medium text-[#8ED4F7] transition-colors hover:text-[#D4F0FF]"
          >
            ← Back to Projects
          </Link>
          <h1
            className="mt-2 text-2xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
          >
            Create a Project
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Link a new project to one of your teams.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          {teamsError && (
            <div className="mb-4">
              <ErrorMessage
                title="Teams unavailable"
                message={teamsError}
                onRetry={() => void loadTeams()}
              />
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mb-4 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5 text-sm text-emerald-200 backdrop-blur-md"
            >
              {successMessage}
            </div>
          )}

          {submitError && (
            <div className="mb-4">
              <ErrorMessage
                title="Could not create project"
                message={submitError}
              />
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="project-team"
                className="block text-xs font-medium tracking-wide text-slate-300"
              >
                Team
              </label>
              {teamsLoading ? (
                <p className="text-sm text-slate-400">Loading teams...</p>
              ) : (
                <select
                  id="project-team"
                  value={teamId}
                  onChange={(e) => setTeamId(e.target.value)}
                  disabled={isSubmitting || teams.length === 0}
                  aria-invalid={fieldErrors.teamId ? "true" : "false"}
                  className={`w-full rounded-xl border bg-slate-900/80 px-3.5 py-2.5 text-sm text-white backdrop-blur-md focus:outline-none focus:ring-2 ${
                    fieldErrors.teamId
                      ? "border-red-400/60 focus:border-red-400 focus:ring-red-500/25"
                      : "border-white/12 focus:border-sky-400/70 focus:ring-sky-500/20"
                  }`}
                >
                  <option value="">Select a team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={String(team.id)}>
                      {team.name}
                    </option>
                  ))}
                </select>
              )}
              {fieldErrors.teamId && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {fieldErrors.teamId}
                </p>
              )}
            </div>

            <Input
              id="project-name"
              label="Project Name"
              type="text"
              placeholder="e.g. Alignment Engine v1"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={fieldErrors.name}
              disabled={isSubmitting}
              required
            />

            <div className="space-y-1.5">
              <label
                htmlFor="project-description"
                className="block text-xs font-medium tracking-wide text-slate-300"
              >
                Description (optional)
              </label>
              <textarea
                id="project-description"
                rows={3}
                placeholder="Describe the project scope..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isSubmitting}
                className="w-full rounded-xl border border-[#D4F0FF]/15 bg-[#D4F0FF]/[0.05] px-3.5 py-2.5 text-sm text-white backdrop-blur-md placeholder:text-slate-400/70 transition-all focus:border-[#58B0E6]/80 focus:bg-[#D4F0FF]/[0.09] focus:outline-none focus:ring-2 focus:ring-[#58B0E6]/25"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                href="/projects"
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.11]"
              >
                Cancel
              </Link>
              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={teamsLoading}
              >
                {isSubmitting ? "Creating..." : "Create Project"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function CreateProjectPage() {
  return (
    <Suspense fallback={<Loading fullScreen label="Loading form..." />}>
      <CreateProjectFormContent />
    </Suspense>
  );
}
