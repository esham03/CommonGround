"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isApiError } from "@/lib/api";
import { createTeam } from "@/lib/teams";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";

interface TeamFormErrors {
  name?: string;
}

export default function CreateTeamPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [fieldErrors, setFieldErrors] = useState<TeamFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const errors: TeamFormErrors = {};
    const trimmedName = name.trim();

    if (!trimmedName) {
      errors.name = "Team name is required.";
    } else if (trimmedName.length < 2) {
      errors.name = "Team name must be at least 2 characters.";
    } else if (trimmedName.length > 100) {
      errors.name = "Team name must be 100 characters or fewer.";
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
      const created = await createTeam({
        name: name.trim(),
        description: description.trim() || undefined,
      });
      setSuccessMessage(`Team "${created.name}" created successfully.`);
      router.push(`/teams/${created.id}`);
    } catch (err) {
      if (isApiError(err)) {
        setSubmitError(err.message);
      } else {
        setSubmitError("Unable to create team. Please try again.");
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
            href="/teams"
            className="text-sm font-medium text-[#8ED4F7] transition-colors hover:text-[#D4F0FF]"
          >
            ← Back to Teams
          </Link>
          <h1
            className="mt-2 text-2xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
          >
            Create a Team
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Set up a team workspace to collaborate on projects.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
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
                title="Could not create team"
                message={submitError}
              />
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              id="team-name"
              label="Team Name"
              type="text"
              placeholder="e.g. Core Platform"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={fieldErrors.name}
              disabled={isSubmitting}
              required
            />

            <div className="space-y-1.5">
              <label
                htmlFor="team-description"
                className="block text-xs font-medium tracking-wide text-slate-300"
              >
                Description (optional)
              </label>
              <textarea
                id="team-description"
                rows={3}
                placeholder="Describe the team's goals or scope..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isSubmitting}
                className="w-full rounded-xl border border-[#D4F0FF]/15 bg-[#D4F0FF]/[0.05] px-3.5 py-2.5 text-sm text-white backdrop-blur-md placeholder:text-slate-400/70 transition-all focus:border-[#58B0E6]/80 focus:bg-[#D4F0FF]/[0.09] focus:outline-none focus:ring-2 focus:ring-[#58B0E6]/25"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                href="/teams"
                className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.11]"
              >
                Cancel
              </Link>
              <Button type="submit" isLoading={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create Team"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
