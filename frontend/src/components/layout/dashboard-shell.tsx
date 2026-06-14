"use client";

import Sidebar from "./sidebar";
import Topbar from "./topbar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="
      min-h-screen
      bg-slate-50
      dark:bg-slate-950
      flex
      transition-colors
      duration-300
      "
    >
      {/* Sidebar */}

      <aside
        className="
        fixed
        left-0
        top-0
        w-64
        h-screen
        z-40
        "
      >
        <Sidebar />
      </aside>

      {/* Main Area */}

      <div
        className="
        flex-1
        ml-64
        flex
        flex-col
        min-h-screen
        "
      >
        {/* Topbar */}

        <div
          className="
          sticky
          top-0
          z-30
          "
        >
          <Topbar />
        </div>

        {/* Content */}

        <main
          className="
          flex-1
          bg-slate-50
          dark:bg-slate-950
          p-8
          transition-colors
          duration-300
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}