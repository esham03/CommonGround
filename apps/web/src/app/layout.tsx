import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/AuthContext";

export const metadata: Metadata = {
  title: "CommonGround — AI Project Alignment & Collaboration",
  description:
    "Futuristic AI-powered project alignment, team orchestration, and collaborative workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="liquid-canvas min-h-screen text-slate-50 antialiased selection:bg-sky-500/30 selection:text-sky-100">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
