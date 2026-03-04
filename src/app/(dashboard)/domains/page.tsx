"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function DomainsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Domains</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage monitored domains
        </p>
      </div>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16 text-center"
      >
        <Globe className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          Add domains to monitor certificates and TLS configuration.
        </p>
      </motion.section>
    </div>
  );
}
