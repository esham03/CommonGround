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
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back to Teams
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Create a Team
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Set up a team workspace to collaborate on projects.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          {successMessage && (
            <div
              role="status"
              className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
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

            <div className="space-y-1">
              <label
                htmlFor="team-description"
                className="block text-sm font-medium text-slate-700"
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
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                href="/teams"
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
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
