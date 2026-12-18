"use client";

import React, { useState } from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="relative min-h-screen">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="animate-pulse-glow absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#58B0E6]/15 blur-3xl" />
          <div className="animate-pulse-glow absolute top-1/3 right-1/6 h-80 w-80 rounded-full bg-[#E11D48]/10 blur-3xl" />
          <div className="animate-pulse-glow absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-[#1B4D2E]/25 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl gap-5 p-3 sm:p-5 lg:p-6">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <Navbar onMenuClick={() => setSidebarOpen(true)} />
            <main className="animate-fade-in-up flex-1 pb-6">{children}</main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
