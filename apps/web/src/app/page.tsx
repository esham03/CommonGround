"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { Loading } from "@/components/ui/Loading";

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <Loading fullScreen label="Loading CommonGround..." />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient Liquid Glass lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="animate-pulse-glow absolute top-1/4 -right-24 h-[26rem] w-[26rem] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="animate-float-slow absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Floating Glass Navbar */}
      <div className="relative mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <header className="glass-panel flex items-center justify-between rounded-2xl px-5 py-3.5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600 text-xs font-bold text-white shadow-[0_0_20px_rgba(56,189,248,0.45)]">
              CG
            </span>
            <span>CommonGround</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-white/20 bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] transition-all hover:brightness-110"
            >
              Create Account
            </Link>
          </div>
        </header>
      </div>

      {/* Hero Section */}
      <main className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="animate-fade-in-up mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-sky-200 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
            <span>Phase 1 Foundation — Secure Team &amp; Project Workspaces</span>
          </div>

          <h1
            className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]"
            style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}
          >
            Align every{" "}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              team, project, and decision
            </span>{" "}
            in one place.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            CommonGround is a modern AI-powered project alignment and
            collaboration platform built for clarity, structured role-based
            access, and effortless team execution.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(56,189,248,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.11] sm:w-auto"
            >
              Sign In to Workspace
            </Link>
          </div>
        </div>

        {/* Floating Liquid Glass Feature Preview Cards */}
        <section
          aria-label="Platform capabilities"
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="glass-card glass-card-interactive rounded-2xl p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sm font-bold text-sky-300">
              01
            </div>
            <h2 className="text-base font-semibold text-white">
              JWT-Secured Sessions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              FastAPI-backed authentication with encrypted bearer tokens,
              protected routes, and instant session restoration.
            </p>
          </div>

          <div className="glass-card glass-card-interactive rounded-2xl p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-sm font-bold text-violet-300">
              02
            </div>
            <h2 className="text-base font-semibold text-white">
              Role-Based Access Control
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Granular Owner, Editor, Member, and Viewer permissions across
              teams and collaborative project spaces.
            </p>
          </div>

          <div className="glass-card glass-card-interactive rounded-2xl p-6 sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/15 text-sm font-bold text-cyan-300">
              03
            </div>
            <h2 className="text-base font-semibold text-white">
              Unified Team &amp; Project Hub
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Organize cross-functional teams, spin up structured projects, and
              prepare for AI alignment workflows.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
