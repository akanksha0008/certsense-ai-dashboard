"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { callDebugApi, type DebugApiResponse } from "@/lib/debugApi";
import type { StreamError } from "./ErrorStreamCard";

interface CriticalAnalysisPanelProps {
  errors: StreamError[];
}

export function CriticalAnalysisPanel({
  errors,
}: CriticalAnalysisPanelProps) {
  const [analysis, setAnalysis] = useState<DebugApiResponse[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const critical = errors.filter((e) => e.severity === "critical").slice(0, 3);

  const handleAnalyze = async () => {
    if (critical.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const results: DebugApiResponse[] = [];
      for (const err of critical) {
        // Sequential on purpose so the demo feels streamed.
        // For production, consider Promise.all with concurrency limits.
        // eslint-disable-next-line no-await-in-loop
        const result = await callDebugApi({
          domain: err.domain,
          errorMessage: err.message,
        });
        results.push(result);
      }
      setAnalysis(results);
    } catch (e) {
      setAnalysis(null);
      setError(
        e instanceof Error ? e.message : "Failed to analyze critical errors.",
      );
    } finally {
      setLoading(false);
    }
  };

  const summary =
    analysis && analysis.length > 0
      ? {
          total: analysis.length,
          chainIssues: analysis.filter((a) =>
            a.rootCause.toLowerCase().includes("chain"),
          ).length,
          expiryIssues: analysis.filter((a) =>
            a.rootCause.toLowerCase().includes("expir"),
          ).length,
        }
      : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border border-border bg-card p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <h2 className="text-sm font-semibold text-foreground">
            Critical fleet analysis
          </h2>
        </div>
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={loading || critical.length === 0}
          className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white hover:bg-accent/90 disabled:opacity-40"
        >
          {loading
            ? "Analyzing critical certs…"
            : `Analyze ${critical.length} critical certs`}
        </button>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Run an AI summary over the top critical certificate failures (mock data
        or backend).
      </p>

      {error && (
        <p className="mt-3 text-xs text-destructive">
          Failed to run fleet analysis: {error}
        </p>
      )}

      {summary && (
        <div className="mt-4 space-y-2 text-xs text-muted-foreground">
          <p>
            Analyzed{" "}
            <span className="font-semibold text-foreground">
              {summary.total}
            </span>{" "}
            critical certificates.
          </p>
          <p>
            AI detected{" "}
            <span className="font-semibold text-foreground">
              {summary.chainIssues}
            </span>{" "}
            likely chain issues and{" "}
            <span className="font-semibold text-foreground">
              {summary.expiryIssues}
            </span>{" "}
            expiry‑related problems.
          </p>
          <p>
            Recommended fleet action: standardize full chain configuration on
            all gateways; ensure automated renewal for certificates expiring in
            the next 30 days.
          </p>
        </div>
      )}
    </motion.section>
  );
}

