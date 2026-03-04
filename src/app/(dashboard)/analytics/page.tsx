"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, AlertTriangle, Shield } from "lucide-react";
import { MetricCard } from "@/components/dashboard";

const metrics = [
  {
    title: "Total certificates",
    value: "3,019",
    trend: "up" as const,
    trendLabel: "+5% vs last month",
    icon: Shield,
    variant: "default" as const,
  },
  {
    title: "Compliance score",
    value: "94%",
    trend: "up" as const,
    trendLabel: "+2%",
    icon: TrendingUp,
    variant: "success" as const,
  },
  {
    title: "Expiring in 30 days",
    value: "12",
    trend: "down" as const,
    trendLabel: "-4",
    icon: AlertTriangle,
    variant: "warning" as const,
  },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Certificate analytics and compliance overview
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m, i) => (
          <MetricCard
            key={m.title}
            title={m.title}
            value={m.value}
            trend={m.trend}
            trendLabel={m.trendLabel}
            icon={m.icon}
            variant={m.variant}
            index={i}
          />
        ))}
      </section>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-xl border border-border bg-card p-8"
      >
        <div className="flex items-center gap-2 text-muted-foreground">
          <BarChart3 className="h-5 w-5" />
          <h2 className="text-base font-semibold text-foreground">
            Analytics placeholder
          </h2>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Add charts (e.g. expiry distribution, issuer breakdown, TLS version
          adoption) here. Integrate with your data source or use a library like
          Recharts or Tremor.
        </p>
      </motion.section>
    </div>
  );
}
