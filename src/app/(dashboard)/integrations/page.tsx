"use client";

import { motion } from "framer-motion";
import { Plug } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Integrations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Connect external services and APIs
        </p>
      </div>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16 text-center"
      >
        <Plug className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          Configure webhooks, Slack, PagerDuty, and other integrations.
        </p>
      </motion.section>
    </div>
  );
}
