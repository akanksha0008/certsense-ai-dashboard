"use client";

import { motion } from "framer-motion";
import { ChevronDown, Shield, FileCheck } from "lucide-react";

export interface ChainNode {
  id: string;
  label: string;
  type: "root" | "intermediate" | "leaf";
  valid?: boolean;
  details?: string;
}

export interface CertificateChainDiagramProps {
  nodes: ChainNode[];
  title?: string;
}

const nodeStyles = {
  root: "border-amber-500/50 bg-amber-500/10 text-amber-200",
  intermediate: "border-blue-500/50 bg-blue-500/10 text-blue-200",
  leaf: "border-success/50 bg-success/10 text-success",
};

export function CertificateChainDiagram({
  nodes,
  title = "Certificate chain",
}: CertificateChainDiagramProps) {
  if (nodes.length === 0) {
    return (
      <section className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
        <p className="text-sm">No chain data available.</p>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="rounded-xl border border-border bg-card p-6 shadow-sm"
    >
      {title && (
        <h2 className="mb-4 text-base font-semibold text-foreground">{title}</h2>
      )}
      <div className="flex flex-col items-center">
        {nodes.map((node, i) => (
          <div key={node.id} className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-2 rounded-lg border-2 px-4 py-3 ${
                nodeStyles[node.type]
              } ${node.valid === false ? "opacity-60 ring-2 ring-destructive" : ""}`}
            >
              {node.type === "root" ? (
                <Shield className="h-5 w-5 flex-shrink-0" aria-hidden />
              ) : (
                <FileCheck className="h-5 w-5 flex-shrink-0" aria-hidden />
              )}
              <div className="text-left">
                <p className="font-medium">{node.label}</p>
                {node.details && (
                  <p className="text-xs opacity-80">{node.details}</p>
                )}
              </div>
            </motion.div>
            {i < nodes.length - 1 && (
              <div className="flex flex-col items-center py-1">
                <ChevronDown
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.section>
  );
}
