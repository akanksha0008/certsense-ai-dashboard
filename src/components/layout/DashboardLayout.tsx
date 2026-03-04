"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileCheck,
  Globe,
  BarChart3,
  Plug,
  Bell,
  Settings,
  RefreshCw,
  FileDown,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/certificates", label: "Certificates", icon: FileCheck },
  { href: "/domains", label: "Domains", icon: Globe },
  { href: "/analytics", label: "Reports", icon: BarChart3 },
  { href: "/integrations", label: "Integrations", icon: Plug },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Sidebar - hidden on small screens, shown as top nav or drawer on mobile */}
      <aside className="w-full border-b border-border bg-card md:w-56 md:flex-shrink-0 md:border-b-0 md:border-r">
        <div className="flex h-14 items-center gap-2 px-4 md:h-auto md:flex-col md:items-stretch md:gap-0 md:px-0 md:py-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 py-3 font-semibold text-foreground md:px-4"
          >
            <span className="text-lg">CertSense AI</span>
          </Link>
          <nav className="flex flex-1 gap-1 overflow-x-auto md:mt-6 md:flex-col md:overflow-visible">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive =
                pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors md:mx-2 ${
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main panel */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur md:px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
            All systems operational
            <span className="hidden sm:inline">· Last scan: 2 min ago</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Settings"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="hidden items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted sm:flex"
              aria-label="Scan certificates now"
            >
              <RefreshCw className="h-4 w-4" />
              Scan now
            </button>
            <button
              type="button"
              className="hidden items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted sm:flex"
              aria-label="Export report"
            >
              <FileDown className="h-4 w-4" />
              Export report
            </button>
            <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium text-foreground">
              JD
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
