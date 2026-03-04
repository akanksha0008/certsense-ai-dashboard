"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileCheck, ChevronRight } from "lucide-react";

const mockCerts = [
  { id: "cert-1", domain: "api.saas-platform.dev", status: "healthy" },
  { id: "cert-2", domain: "vpn.remote-access.corp", status: "critical" },
  { id: "cert-3", domain: "app.example.com", status: "warning" },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Certificates</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse and inspect certificate details
        </p>
      </div>
      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-2 rounded-xl border border-border bg-card"
      >
        {mockCerts.map((c, i) => (
          <li key={c.id}>
            <Link
              href={`/certificate/${c.id}`}
              className="flex items-center justify-between gap-4 border-b border-border p-4 last:border-b-0 hover:bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <FileCheck className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">{c.domain}</p>
                  <p className="text-xs text-muted-foreground capitalize">{c.status}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
