"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Shield, Scan, History } from "lucide-react";
import { callDebugApi } from "@/lib/debugApi";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface AIChatPanelProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  suggestedQuestions?: string[];
  suggestedActions?: { label: string; onClick?: () => void }[];
}

const defaultSuggestedQuestions = [
  "Why did my cert chain fail?",
  "How to fix OCSP stapling?",
  "Best practices for TLS 1.3?",
  "Auto-renew with DigiCert",
];

export function AIChatPanel({
  title = "AI Debug Assistant",
  subtitle = "Powered by CertSense AI — GPT-4 Turbo + SSL/TLS expert model!",
  placeholder = "Ask about a certificate error, TLS configuration, or debugging steps...",
  suggestedQuestions = defaultSuggestedQuestions,
  suggestedActions = [
    { label: "Scan all domains" },
    { label: "View fix history" },
  ],
}: AIChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "I can help you analyze certificate errors, debug TLS chain issues, and suggest automated fixes. Use the buttons below or type your question.",
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setInput("");
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: t };
    setMessages((prev) => [...prev, userMsg]);
    // Keep simple demo reply; real analysis is wired to buttons below.
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            "Thanks, I’ve queued this question. Use the actions below to run a structured certificate analysis demo.",
        },
      ]);
    }, 500);
  };

  const runDemoAnalysis = async () => {
    setIsThinking(true);
    try {
      const analysis = await callDebugApi({
        domain: "api.saas-platform.dev",
        errorMessage: "certificate chain validation failed for intermediate CA",
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: [
            `Here is a structured analysis for api.saas-platform.dev:`,
            ``,
            `Root cause: ${analysis.rootCause}`,
            `Impact: ${analysis.impact}`,
            `Recommended fix: ${analysis.recommendedFix}`,
            `Confidence: ${(analysis.confidenceScore * 100).toFixed(1)}%`,
          ].join("\n"),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            "I could not reach the debug service. For the demo, enable mock mode or ensure the backend is running.",
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <motion.section
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col rounded-xl border border-border bg-card shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />
            Online
            <span className="inline-flex items-center gap-1 rounded bg-success/20 px-1.5 py-0.5 text-success">
              <Shield className="h-3 w-3" />
              Secure
            </span>
          </p>
        </div>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>

      <div
        ref={listRef}
        className="flex max-h-[280px] min-h-[120px] flex-1 flex-col gap-3 overflow-y-auto p-4"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                msg.role === "user"
                  ? "bg-accent text-white"
                  : "bg-muted text-foreground"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border p-4">
        {suggestedActions.map((action, i) => (
          <button
            key={i}
            type="button"
            onClick={action.onClick ?? runDemoAnalysis}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:border-accent/50"
            disabled={isThinking}
          >
            {action.label === "Scan all domains" && <Scan className="h-4 w-4" />}
            {action.label === "View fix history" && <History className="h-4 w-4" />}
            {isThinking ? "Running analysis…" : action.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-border p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className="flex-1 rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            aria-label="Chat input"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50"
            disabled={!input.trim()}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className="rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {q}
            </button>
          ))}
        </div>
      </form>
    </motion.section>
  );
}
