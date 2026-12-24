"use client";

import React, { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { isApiError } from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { Loading } from "@/components/ui/Loading";
import {
  LoginPanel,
  type LoginFormErrors,
} from "@/components/login-3d/LoginPanel";
import type { ArrivalScenePhase } from "@/components/login-3d/types";
import {
  isWebGLAvailable,
  WebGLErrorBoundary,
} from "@/components/login-3d/WebGLErrorBoundary";

const ScooterArrivalCanvas = dynamic(
  () =>
    import("@/components/login-3d/ScooterArrivalCanvas").then(
      (mod) => mod.ScooterArrivalCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#060b10]/60">
        <p className="text-xs font-medium tracking-wider text-[#8ED4F7]/70 uppercase">
          Loading 3D Scene...
        </p>
      </div>
    ),
  }
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PHASE_LABELS: Record<ArrivalScenePhase, string> = {
  arrival: "Scene 1 · Arriving",
  parking: "Scene 2 · Parking Scooter",
  reveal: "Scene 3 · Unlocking Portal",
  interactive: "Scene 4 · Ready",
};

function AmbientFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-float-slow absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#58B0E6]/20 blur-3xl" />
      <div className="animate-pulse-glow absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-[#E11D48]/18 blur-3xl" />
      <div className="animate-float-slow absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#1B4D2E]/30 blur-3xl" />
    </div>
  );
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [webglSupported, setWebglSupported] = useState(false);
  const [scenePhase, setScenePhase] = useState<ArrivalScenePhase>("arrival");
  const [revealProgress, setRevealProgress] = useState(0);
  const [timelineEpoch, setTimelineEpoch] = useState(0);

  const justRegistered = searchParams.get("registered") === "1";

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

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
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Full-bleed 3D Scooter Arrival Stage (with WebGL fallback) */}
      <div className="absolute inset-0">
        {webglSupported ? (
          <WebGLErrorBoundary fallback={<AmbientFallbackBackdrop />}>
            <ScooterArrivalCanvas
              timelineEpoch={timelineEpoch}
              onPhaseChange={setScenePhase}
              onRevealProgress={setRevealProgress}
            />
          </WebGLErrorBoundary>
        ) : (
          <AmbientFallbackBackdrop />
        )}
      </div>

      {/* Subtle gradient scrim on the right so Liquid Glass text always has crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#060b10]/25 to-[#060b10]/75"
      />

      {/* Foreground interactive layer */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 lg:px-10">
        {/* Top bar: Scene phase indicator + Replay */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8ED4F7]/25 bg-[#060b10]/65 px-3.5 py-1.5 text-xs font-medium text-[#D4F0FF] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#4F8F2D] shadow-[0_0_8px_rgba(79,143,45,0.9)]" />
            <span>
              {webglSupported
                ? PHASE_LABELS[scenePhase]
                : "CommonGround · Secure Portal"}
            </span>
          </div>

          {webglSupported && (
            <button
              type="button"
              onClick={() => {
                setScenePhase("arrival");
                setRevealProgress(0);
                setTimelineEpoch((prev) => prev + 1);
              }}
              className="rounded-full border border-[#D4F0FF]/20 bg-[#060b10]/65 px-3.5 py-1.5 text-xs font-medium text-[#8ED4F7] backdrop-blur-md transition-colors hover:border-[#8ED4F7]/45 hover:text-white"
            >
              Replay Arrival
            </button>
          )}
        </div>

        {/* Center/Right Floating Liquid Glass Login Panel */}
        <div className="my-auto flex w-full items-center justify-center py-6 lg:justify-end">
          <LoginPanel
            email={email}
            password={password}
            rememberMe={rememberMe}
            fieldErrors={fieldErrors}
            submitError={submitError}
            justRegistered={justRegistered}
            isSubmitting={isSubmitting}
            revealProgress={webglSupported ? revealProgress : 1}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onRememberMeChange={setRememberMe}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Bottom subtle caption */}
        <div className="hidden items-center justify-between text-xs text-[#8ED4F7]/65 sm:flex">
          <span>Move cursor to explore the 3D scene</span>
          <span>CommonGround · AI Project Alignment</span>
        </div>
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
