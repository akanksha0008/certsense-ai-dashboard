"use client";

import { motion } from "framer-motion";

type ExpiryBucket = "expired" | "0_7" | "8_30" | "31_90" | "gt_90";

interface RenewalKpi {
  bucket: ExpiryBucket;
  label: string;
  count: number;
}

export interface RenewalStats {
  buckets: RenewalKpi[];
  autoRenewEnabled: number;
  autoRenewDisabled: number;
}

const defaultStats: RenewalStats = {
  buckets: [
    { bucket: "expired", label: "Expired", count: 2 },
    { bucket: "0_7", label: "0–7 days", count: 5 },
    { bucket: "8_30", label: "8–30 days", count: 12 },
    { bucket: "31_90", label: "31–90 days", count: 28 },
    { bucket: "gt_90", label: "> 90 days", count: 96 },
  ],
  autoRenewEnabled: 82,
  autoRenewDisabled: 15,
};

const bucketColors: Record<ExpiryBucket, string> = {
  expired: "bg-destructive",
  "0_7": "bg-amber-400",
  "8_30": "bg-amber-300",
  "31_90": "bg-emerald-500",
  gt_90: "bg-slate-600",
};

export function RenewalOverview(props: { stats?: RenewalStats }) {
  const stats = props.stats ?? defaultStats;
  const max = Math.max(...stats.buckets.map((b) => b.count), 1);

  const totalManaged =
    stats.autoRenewEnabled + stats.autoRenewDisabled || 1;
  const autoRenewRate =
    (stats.autoRenewEnabled / totalManaged) * 100;

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col rounded-xl border border-border bg-card p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Renewal readiness
          </h2>
          <p className="text-xs text-muted-foreground">
            Certificates by time to expiry (mock data)
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Auto‑renew coverage:{" "}
          <span className="font-semibold text-foreground">
            {autoRenewRate.toFixed(0)}%
          </span>
        </p>
      </div>

      <div className="mt-4 flex items-end gap-2">
        {stats.buckets.map((bucket) => (
          <div
            key={bucket.bucket}
            className="flex-1 text-center text-[11px] text-muted-foreground"
          >
            <div className="flex h-24 items-end justify-center">
              <div
                className={`${bucketColors[bucket.bucket]} w-6 rounded-t-md`}
                style={{
                  height: `${(bucket.count / max) * 100 || 5}%`,
                }}
              />
            </div>
            <p className="mt-1">{bucket.label}</p>
            <p className="text-[10px] text-muted-foreground">
              {bucket.count}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
        <div className="rounded-lg bg-muted/40 p-2">
          <p className="text-[11px]">Auto‑renew enabled</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {stats.autoRenewEnabled}
          </p>
          <p className="text-[11px]">
            endpoints will renew without manual work.
          </p>
        </div>
        <div className="rounded-lg bg-muted/40 p-2">
          <p className="text-[11px]">Manual renewals</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {stats.autoRenewDisabled}
          </p>
          <p className="text-[11px]">
            need a runbook before expiry windows.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

