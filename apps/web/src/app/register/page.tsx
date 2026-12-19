"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isApiError } from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

interface RegisterFormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated, isLoading: authLoading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<RegisterFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [authLoading, isAuthenticated, router]);

  const validate = (): boolean => {
    const errors: RegisterFormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      errors.name = "Name is required.";
    } else if (trimmedName.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    if (!trimmedEmail) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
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
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setSuccessMessage("Account created! Redirecting to login...");
      router.replace("/login?registered=1");
    } catch (error) {
      if (isApiError(error)) {
        setSubmitError(error.message);
      } else {
        setSubmitError("Unable to create account. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
    return <Loading fullScreen label="Checking session..." />;
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-24 right-1/3 h-80 w-80 rounded-full bg-[#1B4D2E]/30 blur-3xl" />
        <div className="animate-pulse-glow absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#58B0E6]/20 blur-3xl" />
      </div>

      <div className="glass-panel animate-fade-in-up relative w-full max-w-md rounded-3xl p-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#58B0E6] via-[#4F8F2D] to-[#E11D48] text-xs font-bold text-white shadow-[0_0_14px_rgba(88,176,230,0.45)]">
              CG
            </span>
            CommonGround
          </Link>
          <h1
            className="mt-5 text-2xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
          >
            Create your CommonGround account
          </h1>
          <p className="mt-1 text-sm text-[#8ED4F7]/75">
            Join your team and start aligning on projects.
          </p>
        </div>

        {successMessage && (
          <div
            role="status"
            className="mb-4 rounded-2xl border border-[#4F8F2D]/40 bg-[#1B4D2E]/35 p-3.5 text-sm text-emerald-100 backdrop-blur-md"
          >
            {successMessage}
          </div>
        )}

        {submitError && (
          <div className="mb-4">
            <ErrorMessage title="Registration failed" message={submitError} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="name"
            label="Name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={fieldErrors.name}
            disabled={isSubmitting}
            required
          />

          <Input
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            disabled={isSubmitting}
            required
          />

          <Input
            id="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            hint={`Must be at least ${MIN_PASSWORD_LENGTH} characters.`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            disabled={isSubmitting}
            required
          />

          <Input
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={fieldErrors.confirmPassword}
            disabled={isSubmitting}
            required
          />

          <Button
            type="submit"
            isLoading={isSubmitting}
            className="mt-2 w-full"
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-300/80">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#8ED4F7] underline decoration-[#58B0E6]/45 underline-offset-4 transition-colors hover:text-[#D4F0FF]"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
