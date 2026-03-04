"use client";

import {
  MetricCard,
  ErrorStreamCard,
  AIChatPanel,
  RenewalOverview,
  CriticalAnalysisPanel,
} from "@/components/dashboard";
import { Shield, AlertTriangle, AlertCircle, Lightbulb } from "lucide-react";
import type { StreamError } from "@/components/dashboard";

const mockErrors: StreamError[] = [
  {
    id: "1",
    domain: "api.saas-platform.dev",
    tag: "CERT_EXPIRY_SOON",
    message: "Certificate expires in 6 days",
    timeAgo: "just now",
    severity: "warning",
  },
  {
    id: "2",
    domain: "vpn.remote-access.corp",
    tag: "CERT_REVOKED",
    message: "Certificate has been revoked by the issuing CA",
    timeAgo: "1m ago",
    severity: "critical",
  },
  {
    id: "3",
    domain: "legacy.internal",
    tag: "SSL_ERROR_EXPIRED",
    message: "connection refused by clients",
    timeAgo: "4d left",
    severity: "critical",
  },
  {
    id: "4",
    domain: "app.example.com",
    tag: "CHAIN_VALIDATION_FAILED",
    message: "Intermediate CA certificate missing from chain",
    timeAgo: "2 days ago",
    severity: "critical",
  },
  {
    id: "5",
    domain: "cdn.static.io",
    tag: "CERT_EXPIRY_SOON",
    message: "auto-renewal failed",
    timeAgo: "912h ago",
    severity: "warning",
  },
  {
    id: "6",
    domain: "mail.company.org",
    tag: "HOSTNAME_MISMATCH",
    message: "CN does not match requested hostname",
    timeAgo: "11 days left",
    severity: "critical",
  },
  {
    id: "7",
    domain: "old-api.legacy.com",
    tag: "WEAK_CIPHER_SUITE",
    message: "TLS 1.0 detected - deprecated protocol in use",
    timeAgo: "5m ago",
    severity: "warning",
  },
];

const summary = {
  events: 12,
  critical: 5,
  warnings: 6,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Certificate intelligence and real-time error stream
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Healthy Certificates"
          value="2,847"
          trend="up"
          trendLabel="+12%"
          icon={Shield}
          variant="success"
          index={0}
        />
        <MetricCard
          title="Warnings"
          value="143"
          trend="up"
          trendLabel="+8%"
          icon={AlertTriangle}
          variant="warning"
          index={1}
        />
        <MetricCard
          title="Critical Issues"
          value="29"
          trend="down"
          trendLabel="-3%"
          icon={AlertCircle}
          variant="destructive"
          index={2}
        />
        <MetricCard
          title="AI Fixes Suggested"
          value="186"
          trend="up"
          trendLabel="+24%"
          icon={Lightbulb}
          variant="accent"
          index={3}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <RenewalOverview />
        <CriticalAnalysisPanel errors={mockErrors} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <ErrorStreamCard summary={summary} errors={mockErrors} />
        <AIChatPanel />
      </section>
    </div>
  );
}
