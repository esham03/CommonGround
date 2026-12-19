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
      <div className="flex h-16 items-center justify-between border-b border-[#D4F0FF]/10 px-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white"
          onClick={onClose}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#58B0E6] via-[#4F8F2D] to-[#E11D48] text-xs font-bold text-white shadow-[0_0_18px_rgba(88,176,230,0.45)]">
            CG
          </span>
          <span className="bg-gradient-to-r from-[#D4F0FF] via-[#8ED4F7] to-white bg-clip-text text-transparent">
            CommonGround
          </span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-[#D4F0FF]/10 hover:text-white lg:hidden"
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
                  ? "border border-[#8ED4F7]/30 bg-gradient-to-r from-[#58B0E6]/25 via-[#1B4D2E]/30 to-[#8B0022]/20 text-white shadow-[inset_0_1px_0_rgba(212,240,255,0.2)]"
                  : "border border-transparent text-slate-300/80 hover:border-[#D4F0FF]/15 hover:bg-[#D4F0FF]/[0.06] hover:text-[#D4F0FF]"
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#8ED4F7] shadow-[0_0_8px_rgba(142,212,247,0.9)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl border border-[#4F8F2D]/30 bg-[#1B4D2E]/30 p-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#4F8F2D] shadow-[0_0_8px_rgba(79,143,45,0.9)]" />
          <p className="text-xs font-medium text-[#D4F0FF]">Phase 1 Workspace</p>
        </div>
        <p className="mt-1 text-xs text-[#8ED4F7]/75">
          AI Alignment &amp; Collaboration
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex p-3 lg:hidden">
          <div
            className="fixed inset-0 bg-[#060b10]/75 backdrop-blur-sm"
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
