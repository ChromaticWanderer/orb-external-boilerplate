/**
 * Dashboard Page (Optional — Authenticated Area)
 *
 * Starter dashboard page. Replace with your app's main content.
 */

import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo/metadata";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  IconUsers,
  IconChartBar,
  IconCurrencyDollar,
  IconTrendingUp,
} from "@tabler/icons-react";

export const metadata: Metadata = createMetadata({ title: "Dashboard" });

const stats = [
  {
    title: "Total Users",
    value: "1,234",
    change: "+12%",
    icon: IconUsers,
  },
  {
    title: "Revenue",
    value: "$12,345",
    change: "+8%",
    icon: IconCurrencyDollar,
  },
  {
    title: "Active Projects",
    value: "23",
    change: "+3",
    icon: IconChartBar,
  },
  {
    title: "Growth Rate",
    value: "15.2%",
    change: "+2.1%",
    icon: IconTrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back. Here&apos;s an overview of your account.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 dark:text-green-400">
                  {stat.change}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Placeholder content */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Your recent activity will appear here. This is a placeholder —
            replace with real data from your Supabase database.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
