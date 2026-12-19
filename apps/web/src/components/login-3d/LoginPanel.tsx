"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { Input } from "@/components/ui/Input";

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export interface LoginPanelProps {
  email: string;
  password: string;
  rememberMe: boolean;
  fieldErrors: LoginFormErrors;
  submitError: string | null;
  justRegistered: boolean;
  isSubmitting: boolean;
  revealProgress: number;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onRememberMeChange: (checked: boolean) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function LoginPanel({
  email,
  password,
  rememberMe,
  fieldErrors,
  submitError,
  justRegistered,
  isSubmitting,
  revealProgress,
  onEmailChange,
  onPasswordChange,
  onRememberMeChange,
  onSubmit,
}: LoginPanelProps) {
  const [forgotNotice, setForgotNotice] = useState(false);

  // Keep panel interactive at all times, while unfolding smoothly in 3D during reveal
  const isRevealed = revealProgress >= 0.15;

  return (
    <motion.div
      initial={{ opacity: 0.9, rotateY: -10, scale: 0.96, x: -16 }}
      animate={{
        opacity: 1,
        rotateY: isRevealed ? 0 : -6,
        scale: isRevealed ? 1 : 0.98,
        x: 0,
      }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className="glass-panel relative w-full max-w-md rounded-3xl p-7 shadow-[0_24px_70px_-15px_rgba(88,176,230,0.28)] sm:p-8"
    >
      {/* Top specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D4F0FF]/55 to-transparent"
      />

      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-semibold text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#58B0E6] via-[#4F8F2D] to-[#E11D48] text-xs font-bold text-white shadow-[0_0_18px_rgba(88,176,230,0.5)]">
            CG
          </span>
          <span className="bg-gradient-to-r from-[#D4F0FF] to-[#8ED4F7] bg-clip-text text-transparent">
            CommonGround
          </span>
        </Link>

        <h1
          className="mt-5 text-3xl font-bold tracking-tight text-white"
          style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
        >
          Welcome Back
        </h1>
        <p className="mt-1 text-sm text-[#8ED4F7]/85">
          Your community. Your space.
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

      {forgotNotice && (
        <div
          role="status"
          className="mb-4 rounded-2xl border border-[#58B0E6]/35 bg-[#58B0E6]/10 p-3 text-xs text-[#D4F0FF]"
        >
          Password recovery is not yet enabled on the Phase 1 backend. Please
          contact your workspace administrator if you need a reset.
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Input
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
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
          onChange={(e) => onPasswordChange(e.target.value)}
          error={fieldErrors.password}
          disabled={isSubmitting}
          required
        />

        <div className="flex items-center justify-between pt-0.5 text-xs">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[#D4F0FF]/85">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => onRememberMeChange(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#8ED4F7]/30 bg-white/10 accent-[#58B0E6]"
            />
            <span>Remember Me</span>
          </label>

          <button
            type="button"
            onClick={() => setForgotNotice((prev) => !prev)}
            className="font-medium text-[#8ED4F7] transition-colors hover:text-[#D4F0FF]"
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          isLoading={isSubmitting}
          className="mt-2 w-full tracking-wide"
        >
          {isSubmitting ? "SIGNING IN..." : "SIGN IN"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-300/85">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-[#8ED4F7] underline decoration-[#58B0E6]/45 underline-offset-4 transition-colors hover:text-[#D4F0FF]"
        >
          Create Account
        </Link>
      </p>
    </motion.div>
  );
}
