"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type MetricTrend = "up" | "down" | "neutral";
export type MetricVariant = "default" | "success" | "warning" | "destructive" | "accent";

export interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: MetricTrend;
  trendLabel?: string;
  icon: LucideIcon;
  variant?: MetricVariant;
  index?: number;
}

const variantStyles: Record<MetricVariant, string> = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
  accent: "text-accent",
};

const trendColors: Record<MetricTrend, string> = {
  up: "text-success",
  down: "text-destructive",
  neutral: "text-muted-foreground",
};

export function MetricCard({
  title,
  value,
  trend = "neutral",
  trendLabel,
  icon: Icon,
  variant = "default",
  index = 0,
}: MetricCardProps) {
  const trendIcon =
    trend === "up" ? "↑" : trend === "down" ? "↓" : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md md:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className={`mt-1 truncate text-2xl font-semibold tabular-nums md:text-3xl ${variantStyles[variant]}`}>
            {value}
          </p>
          {trendLabel != null && (
            <p className={`mt-1 flex items-center gap-1 text-xs ${trendColors[trend]}`}>
              {trendIcon != null && <span>{trendIcon}</span>}
              <span>{trendLabel}</span>
            </p>
          )}
        </div>
        <div className={`flex-shrink-0 rounded-lg p-2 ${variant === "success" ? "bg-success/15" : variant === "warning" ? "bg-warning/15" : variant === "destructive" ? "bg-destructive/15" : variant === "accent" ? "bg-accent/15" : "bg-muted"}`}>
          <Icon className={`h-5 w-5 md:h-6 md:w-6 ${variantStyles[variant]}`} aria-hidden />
        </div>
      </div>
    </motion.article>
  );
}
