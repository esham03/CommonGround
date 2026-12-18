"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { isApiError } from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LoginFormErrors {
  email?: string;
  password?: string;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const justRegistered = searchParams.get("registered") === "1";

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [authLoading, isAuthenticated, router]);

  const validate = (): boolean => {
    const errors: LoginFormErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Password is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await login({
        email: email.trim(),
        password,
      });
      router.replace("/dashboard");
    } catch (error) {
      if (isApiError(error)) {
        setSubmitError(error.message);
      } else {
        setSubmitError("Unable to sign in. Please try again.");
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
        <div className="animate-float-slow absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#58B0E6]/20 blur-3xl" />
        <div className="animate-pulse-glow absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#E11D48]/15 blur-3xl" />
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
            Login to CommonGround
          </h1>
          <p className="mt-1 text-sm text-[#8ED4F7]/75">
            Enter your credentials to access your workspace.
          </p>
        </div>

        {justRegistered && !submitError && (
          <div
            role="status"
            className="mb-4 rounded-2xl border border-[#4F8F2D]/40 bg-[#1B4D2E]/35 p-3.5 text-sm text-emerald-100 backdrop-blur-md"
          >
            Account created successfully. Please sign in with your credentials.
          </div>
        )}

        {submitError && (
          <div className="mb-4">
            <ErrorMessage title="Login failed" message={submitError} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            disabled={isSubmitting}
            required
          />

          <Button
            type="submit"
            isLoading={isSubmitting}
            className="mt-2 w-full"
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-300/80">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-[#8ED4F7] underline decoration-[#58B0E6]/45 underline-offset-4 transition-colors hover:text-[#D4F0FF]"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading fullScreen label="Loading login..." />}>
      <LoginFormContent />
    </Suspense>
  );
}
