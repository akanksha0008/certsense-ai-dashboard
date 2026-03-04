"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { CertificateChainDiagram } from "@/components/dashboard";
import { ArrowLeft, Calendar, Fingerprint } from "lucide-react";
import Link from "next/link";

const mockChain = [
  {
    id: "root",
    label: "DigiCert Global Root G2",
    type: "root" as const,
    valid: true,
    details: "RSA 4096, Valid until 2036",
  },
  {
    id: "intermediate",
    label: "DigiCert TLS RSA SHA256 2020 CA1",
    type: "intermediate" as const,
    valid: true,
    details: "RSA 2048, Valid until 2025",
  },
  {
    id: "leaf",
    label: "api.saas-platform.dev",
    type: "leaf" as const,
    valid: true,
    details: "SAN: *.saas-platform.dev, Expires in 87 days",
  },
];

export default function CertificatePage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0] ?? "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Certificate {id || "Details"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Chain validation and metadata
            </p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <section className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold text-foreground">
            Chain
          </h2>
          <CertificateChainDiagram nodes={mockChain} />
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-base font-semibold text-foreground">
              Details
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Fingerprint className="h-4 w-4 flex-shrink-0" />
                <span>Serial: 03:A2:…:F1</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4 flex-shrink-0" />
                <span>Valid from 2024-01-15 to 2025-04-13</span>
              </div>
              <div>
                <dt className="text-muted-foreground">Issuer</dt>
                <dd className="font-medium text-foreground">
                  DigiCert
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Subject</dt>
                <dd className="font-medium text-foreground">
                  api.saas-platform.dev
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </motion.div>
    </div>
  );
}
