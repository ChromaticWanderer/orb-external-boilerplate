/**
 * App Layout (Optional — Authenticated Area)
 *
 * This layout wraps all authenticated pages (dashboard, settings, etc.).
 * It provides a sidebar + top navbar shell.
 *
 * To enable:
 * 1. Set NEXT_PUBLIC_ENABLE_AUTH=true in .env.local
 * 2. Configure Supabase Auth providers
 * 3. The middleware will automatically protect these routes
 */

"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { AppNavbar } from "@/components/layout/navbar";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AppNavbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}
