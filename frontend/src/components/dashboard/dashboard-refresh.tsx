"use client";

interface DashboardRefreshProps {

  lastUpdated: string;

  onRefresh: () => Promise<void>;

}

export default function DashboardRefresh({

  lastUpdated,

  onRefresh,

}: DashboardRefreshProps) {

  return (

    <div
      className="
      flex
      items-center
      gap-4
      "
    >

      <p
        className="
        text-sm
        text-slate-500
        dark:text-slate-400
        "
      >
        Last Updated:
        {" "}
        {lastUpdated}
      </p>

      <button

        onClick={onRefresh}

        className="
        px-4
        py-2
        bg-blue-600
        hover:bg-blue-700
        text-white
        rounded-xl
        text-sm
        font-medium
        shadow-sm
        transition-all
        duration-200
        "

      >
        Refresh
      </button>

    </div>

  );

}