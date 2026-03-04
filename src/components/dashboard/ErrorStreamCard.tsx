"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, AlertTriangle, AlertCircle, RotateCcw } from "lucide-react";
import { callDebugApi, type DebugApiResponse } from "@/lib/debugApi";

export type ErrorSeverity = "critical" | "warning";

export interface StreamError {
  id: string;
  domain: string;
  tag: string;
  message: string;
  timeAgo: string;
  severity: ErrorSeverity;
}

export interface ErrorStreamCardProps {
  title?: string;
  summary?: { events: number; critical: number; warnings: number };
  errors: StreamError[];
  searchPlaceholder?: string;
}

const severityConfig = {
  critical: {
    icon: AlertCircle,
    iconClass: "text-destructive",
    tagClass: "bg-destructive/20 text-destructive border-destructive/30",
  },
  warning: {
    icon: AlertTriangle,
    iconClass: "text-warning",
    tagClass: "bg-warning/20 text-warning border-warning/30",
  },
};

export function ErrorStreamCard({
  title = "Live Certificate Error Stream",
  summary = { events: 0, critical: 0, warnings: 0 },
  errors,
  searchPlaceholder = "Search errors...",
}: ErrorStreamCardProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "critical" | "warning">("all");
  const [selectedErrorId, setSelectedErrorId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DebugApiResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const filtered = errors.filter((e) => {
    const matchesSearch =
      !search ||
      e.domain.toLowerCase().includes(search.toLowerCase()) ||
      e.tag.toLowerCase().includes(search.toLowerCase()) ||
      e.message.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" || e.severity === filter;
    return matchesSearch && matchesFilter;
  });

  const handleAskAi = async (err: StreamError) => {
    setSelectedErrorId(err.id);
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await callDebugApi({
        domain: err.domain,
        errorMessage: err.message,
      });
      setAnalysis(result);
    } catch (error) {
      setAnalysis(null);
      setAnalysisError(
        error instanceof Error ? error.message : "Failed to analyze error.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col rounded-xl border border-border bg-card shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <span className="rounded bg-destructive/20 px-2 py-0.5 text-xs font-medium text-destructive">
            LIVE
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {summary.events} events · {summary.critical} critical · {summary.warnings} warnings
        </p>
      </div>

      <div className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-muted/50 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            aria-label="Search errors"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["all", "critical", "warning"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-accent text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilter("all");
            }}
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Reset filters"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="max-h-[320px] overflow-y-auto px-4 pb-4">
        <ul className="space-y-2" role="list">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground"
              >
                No errors match the current filters.
              </motion.li>
            ) : (
              filtered.map((err, i) => {
                const config = severityConfig[err.severity];
                const Icon = config.icon;
                const isSelected = selectedErrorId === err.id;
                return (
                  <motion.li
                    key={err.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ delay: i * 0.02 }}
                    className="flex gap-3 rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/50"
                  >
                    <Icon
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${config.iconClass}`}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-sm font-medium text-foreground">
                        {err.domain}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded border px-1.5 py-0.5 text-xs font-medium ${config.tagClass}`}
                        >
                          {err.tag}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {err.timeAgo}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {err.message}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAskAi(err)}
                          className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white hover:bg-accent/90 disabled:opacity-50"
                          disabled={isAnalyzing && isSelected}
                        >
                          {isAnalyzing && isSelected ? "Analyzing…" : "Ask AI"}
                        </button>
                      </div>
                    </div>
                  </motion.li>
                );
              })
            )}
          </AnimatePresence>
        </ul>
      </div>

      {(analysis || analysisError) && (
        <div className="border-t border-border bg-card/80 px-4 py-3 text-xs text-muted-foreground">
          {analysis && selectedErrorId && (
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-foreground">
                AI analysis
              </p>
              <p>
                <span className="font-semibold">Root cause:</span>{" "}
                {analysis.rootCause}
              </p>
              <p>
                <span className="font-semibold">Impact:</span>{" "}
                {analysis.impact}
              </p>
              <p>
                <span className="font-semibold">Recommended fix:</span>{" "}
                {analysis.recommendedFix}
              </p>
              <p>
                <span className="font-semibold">Confidence:</span>{" "}
                {(analysis.confidenceScore * 100).toFixed(1)}%
              </p>
              {analysis.fixScript && (
                <div className="mt-2">
                  <p className="font-semibold text-foreground">
                    Fix script (mock):
                  </p>
                  <pre className="mt-1 overflow-x-auto rounded bg-muted px-2 py-1 font-mono text-[10px] leading-snug text-muted-foreground">
                    <code>{analysis.fixScript}</code>
                  </pre>
                </div>
              )}
              {analysis.runbookSteps && analysis.runbookSteps.length > 0 && (
                <div className="mt-2">
                  <p className="font-semibold text-foreground">Runbook:</p>
                  <ol className="mt-1 list-decimal pl-4">
                    {analysis.runbookSteps.map((step) => (
                      <li key={step} className="mb-0.5">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
          {analysisError && (
            <p className="text-[11px] text-destructive">
              Failed to fetch AI analysis: {analysisError}
            </p>
          )}
        </div>
      )}
    </motion.section>
  );
}
