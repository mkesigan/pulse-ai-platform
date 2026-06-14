"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  FileText,
  Bell,
  Brain,
  Settings,
  Activity,
  Star,
} from "lucide-react";

const items = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/watchlists",
    label: "Watchlists",
    icon: Star,
  },
  {
    href: "/reports",
    label: "Reports",
    icon: FileText,
  },
  {
    href: "/alerts",
    label: "Alerts",
    icon: Bell,
  },
  {
    href: "/agent-runs",
    label: "Agent Runs",
    icon: Activity,
  },
  {
    href: "/intelligence",
    label: "Intelligence",
    icon: Brain,
  },
  {
    href: "/settings",
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
      w-64
      h-full
      bg-white
      dark:bg-slate-900
      border-r
      border-slate-200
      dark:border-slate-800
      px-6
      py-8
      transition-colors
      duration-300
      "
    >
      <h1
        className="
        text-4xl
        font-extrabold
        tracking-tight
        text-slate-900
        dark:text-white
        mb-10
        "
      >
        PulseAI
      </h1>

      <nav
        className="
        flex
        flex-col
        gap-2
        "
      >
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="
              flex
              items-center
              gap-3
              rounded-xl
              px-4
              py-3
              text-slate-700
              dark:text-slate-300
              hover:bg-blue-50
              hover:text-blue-600
              dark:hover:bg-slate-800
              dark:hover:text-blue-400
              transition-all
              duration-200
              font-medium
              "
            >
              <Icon size={19} />

              <span>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}