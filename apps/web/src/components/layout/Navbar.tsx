"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/Button";

export interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "CG";

  return (
    <header className="glass-panel sticky top-4 z-30 flex h-16 items-center justify-between rounded-2xl px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-xl border border-[#8ED4F7]/25 bg-[#D4F0FF]/[0.07] px-3 py-1.5 text-xs font-medium text-[#D4F0FF] transition-colors hover:bg-[#D4F0FF]/[0.14] lg:hidden"
        >
          Menu
        </button>
        <span className="text-sm font-semibold text-white lg:hidden">
          CommonGround
        </span>
        <div className="hidden items-center gap-2 text-xs text-[#8ED4F7]/85 lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#58B0E6]" />
          <span>Workspace</span>
        </div>
      </div>

      <div className="relative flex items-center gap-3">
        {user && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              className="flex items-center gap-2.5 rounded-xl border border-[#D4F0FF]/15 bg-[#D4F0FF]/[0.06] px-2.5 py-1.5 text-left transition-colors hover:border-[#8ED4F7]/35 hover:bg-[#D4F0FF]/[0.12]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#58B0E6] to-[#1B4D2E] text-xs font-semibold text-white">
                {initials}
              </span>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-white">{user.name}</p>
                <p className="text-[11px] text-[#8ED4F7]/75">{user.email}</p>
              </div>
              <span className="text-[10px] text-[#8ED4F7]">▾</span>
            </button>

            {profileOpen && (
              <div className="glass-panel animate-fade-in-up absolute right-0 mt-2 w-56 rounded-2xl p-2 shadow-2xl">
                <div className="border-b border-[#D4F0FF]/10 px-3 py-2">
                  <p className="text-xs font-semibold text-white">
                    {user.name}
                  </p>
                  <p className="truncate text-[11px] text-[#8ED4F7]/80">
                    {user.email}
                  </p>
                </div>
                <div className="mt-1 space-y-1">
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-[#D4F0FF] transition-colors hover:bg-[#58B0E6]/15 hover:text-white"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/teams"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-[#D4F0FF] transition-colors hover:bg-[#58B0E6]/15 hover:text-white"
                  >
                    Teams
                  </Link>
                  <Link
                    href="/projects"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-xs font-medium text-[#D4F0FF] transition-colors hover:bg-[#58B0E6]/15 hover:text-white"
                  >
                    Projects
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        <Button variant="secondary" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}
