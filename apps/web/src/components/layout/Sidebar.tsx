"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/teams", label: "Teams" },
  { href: "/projects", label: "Projects" },
];

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const navContent = (
    <div className="glass-panel flex h-full flex-col rounded-2xl">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white"
          onClick={onClose}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600 text-xs font-bold text-white shadow-[0_0_18px_rgba(56,189,248,0.45)]">
            CG
          </span>
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            CommonGround
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-white lg:hidden"
        >
          ✕
        </button>
      </div>

      <nav aria-label="Primary navigation" className="flex-1 space-y-1.5 p-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border border-white/20 bg-gradient-to-r from-sky-500/20 via-blue-500/15 to-violet-500/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                  : "border border-transparent text-slate-400 hover:border-white/10 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <p className="text-xs font-medium text-slate-200">Phase 1 Workspace</p>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          AI Alignment &amp; Collaboration
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop floating sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex p-3 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full w-64 max-w-xs">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
