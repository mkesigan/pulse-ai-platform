"use client";

import Link from "next/link";

import KPICard from "@/components/dashboard/kpi-card";
import PulseChart from "@/components/dashboard/pulse-chart";
import AgentRunsTable from "@/components/dashboard/agent-runs-table";
import NotificationsPanel from "@/components/dashboard/notifications-panel";
import DecisionCard from "@/components/dashboard/decision-card";

import {usePulseScore,useReports,useAlerts,} from "@/hooks/use-dashboard";

import {useAgentRuns,} from "@/hooks/use-agent-runs";

import {useSentimentTrend,} from "@/hooks/use-analytics";

import {useNotifications,} from "@/hooks/use-notifications";

import { useState, useEffect } from "react";

import { useDecision } from "@/hooks/use-decision";

import DashboardRefresh from "@/components/dashboard/dashboard-refresh";

import WelcomeBanner from "@/components/dashboard/welcome-banner";

import Skeleton from "@/components/ui/skeleton";

export default function DashboardPage() {

  const pulse = usePulseScore();

  const reports = useReports();

  const alerts = useAlerts();

  const sentiment = useSentimentTrend();

  const runs = useAgentRuns();

  const notifications = useNotifications();

  const decision = useDecision();
  

  const [
    lastUpdated,
    setLastUpdated
  ] = useState<string>(
    new Date().toLocaleString()
  );

useEffect(() => {

  setLastUpdated(
    new Date().toLocaleString()
  );

}, []);


const refreshDashboard =
  async () => {

    await Promise.all([

      pulse.refetch(),

      reports.refetch(),

      alerts.refetch(),

      sentiment.refetch(),

      runs.refetch(),

      notifications.refetch(),

      decision.refetch(),

    ]);

    setLastUpdated(
      new Date().toLocaleString()
    );

  };

  if (

  pulse.isLoading ||

  reports.isLoading ||

  alerts.isLoading

) {

  return (

    <div
      className="
      space-y-6
      "
    >

      <Skeleton
        className="
        h-12
        w-72
        "
      />

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-4
        gap-6
        "
      >

        <Skeleton className="h-32" />

        <Skeleton className="h-32" />

        <Skeleton className="h-32" />

        <Skeleton className="h-32" />

      </div>

      <Skeleton
        className="
        h-96
        "
      />

    </div>

  );

}




  return (

    <div
      className="
      space-y-8
      text-slate-900
      dark:text-white
      transition-colors
      "
    >

      {/* Header */}

      <div
        className="
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-4
        "
      >

        <div>

          <h1
            className="
            text-4xl
            font-bold
            text-slate-900
            dark:text-white
            transition-colors
            "
          >
            PulseAI Dashboard
          </h1>

          <p
            className="
            text-slate-500
            dark:text-slate-400
            mt-2
            transition-colors
            "
          >
            AI-powered market intelligence and portfolio monitoring.
          </p>

        </div>


        <DashboardRefresh

          lastUpdated={
            lastUpdated
          }

          onRefresh={
            refreshDashboard
          }

        />

      </div>

      <WelcomeBanner />

      {/* KPI Section */}

      <section
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >

        <Link href="/dashboard">

          <div
            className="
            hover:scale-[1.02]
            transition-all
            duration-200
            "
          >
            <KPICard
              title="Pulse Score"
              value={
                pulse.data?.pulse_score !== undefined
                  ? Number(
                      pulse.data.pulse_score
                    ).toFixed(4)
                  : "0.0000"
              }
            />
          </div>

        </Link>

        <Link href="/reports">

          <div
            className="
            hover:scale-[1.02]
            transition-all
            duration-200
            "
          >
            <KPICard
              title="Reports"
              value={
                reports.data?.length ?? 0
              }
            />
          </div>

        </Link>

        <Link href="/alerts">

          <div
            className="
            hover:scale-[1.02]
            transition-all
            duration-200
            "
          >
            <KPICard
              title="Alerts"
              value={
                alerts.data?.length ?? 0
              }
            />
          </div>

        </Link>

        <Link href="/agent-runs">

          <div
            className="
            hover:scale-[1.02]
            transition-all
            duration-200
            "
          >
            <KPICard
              title="Agent Runs"
              value={
                runs.data?.length ?? 0
              }
            />
          </div>

        </Link>

      </section>

      {/* Main Dashboard Grid */}

      <section
        className="
        grid
        grid-cols-1
        xl:grid-cols-3
        gap-6
        "
      >

        {/* LEFT COLUMN */}
        <div
          className="
          xl:col-span-2
          flex
          flex-col
          gap-6
          "
        >

          

          {/* Sentiment Trend */}

          <div
            className="
            bg-white
            dark:bg-slate-800
            rounded-2xl
            border
            border-slate-200
            dark:border-slate-700
            shadow-sm
            p-6
            h-[520px]
            flex
            flex-col
            transition-colors
            "
          >

            <div
            className="
            flex
            items-center
            justify-between
            mb-6
            "
          >

            <div>

              <h2
                className="
                text-2xl
                font-semibold
                text-slate-900
                dark:text-white
                "
              >
                Sentiment Trend
              </h2>

              <p
                className="
                text-sm
                text-slate-500
                dark:text-slate-400
                mt-1
                "
              >
                AI-generated sentiment analytics.
              </p>

            </div>

          </div>


            <div className="flex-1">
              <PulseChart
                data={
                  sentiment.data ?? []
                }
              />
            </div>

          </div>

          {/* Notifications */}

          <div
            className="
            bg-white
            dark:bg-slate-800
            rounded-2xl
            border
            border-slate-200
            dark:border-slate-700
            shadow-sm
            hover:shadow-md
            transition-all
            duration-200
            p-6
            "
          >

            <div
            className="
            flex
            items-center
            justify-between
            mb-5
            "
          >

            <div>

              <h2
                className="
                text-2xl
                font-semibold
                text-slate-900
                dark:text-white
                "
              >
                Latest Notifications
              </h2>

              <p
                className="
                text-sm
                text-slate-500
                dark:text-slate-400
                mt-1
                "
              >
                Recent alerts and AI activity.
              </p>

            </div>

            <Link
              href="/alerts"
              className="
              text-blue-600
              dark:text-blue-400
              hover:underline
              text-sm
              "
            >
              View Alerts →
            </Link>


          </div>
            <div
              className="
              h-[437px]
              overflow-y-auto
              pr-2
              "
            >
              <NotificationsPanel
                data={
                  (notifications.data ?? []).slice(
                    0,
                    10
                  )
                }
              />
            </div>


          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div
          className="
          flex
          flex-col
          gap-6
          "
        >

          {/* AI Decision */}

          <div
            className="
            bg-white
            dark:bg-slate-800
            rounded-2xl
            border
            border-slate-200
            dark:border-slate-700
            shadow-sm
            hover:shadow-md
            transition-all
            duration-200
            p-6
            flex-none
            "
          >

            <div
              className="
              flex
              items-center
              justify-between
              mb-5
              "
            >

              <div>

                <h2
                  className="
                  text-2xl
                  font-semibold
                  text-slate-900
                  dark:text-white
                  "
                >
                  AI Recommendation
                </h2>

                <p
                  className="
                  text-sm
                  text-slate-500
                  dark:text-slate-400
                  mt-1
                  "
                >
                  Generated from autonomous market agents.
                </p>

              </div>

            </div>

            <DecisionCard
                recommendation={
                  decision.data?.recommendation ??
                  "N/A"
                }
                risk={
                  decision.data?.risk_level ??
                  "N/A"
                }
              />

          </div>

          {/* Agent Runs */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              shadow-sm
              hover:shadow-md
              transition-all
              duration-200
              p-6
              flex
              flex-col
            "
          >
            <div
              className="
              flex
              items-center
              justify-between
              mb-4
              "
            >

              <div>

                <h2
                  className="
                  text-2xl
                  font-semibold
                  text-slate-900
                  dark:text-white
                  "
                >
                  Recent Agent Runs
                </h2>

                <p
                  className="
                  text-sm
                  text-slate-500
                  dark:text-slate-400
                  mt-1
                  "
                >
                  Latest autonomous workflow executions.
                </p>

              </div>

              <Link
                href="/agent-runs"
                className="
                text-blue-600
                dark:text-blue-400
                hover:underline
                text-sm
                "
              >
                View All →
              </Link>

            </div>

            <div
              className="
              h-[670px]
              overflow-y-auto
              mt-2
              "
            >
              <AgentRunsTable
                data={
                  (runs.data ?? []).slice(
                    0,
                    20
                  )
                }
              />
            </div>

          </div>

        </div>

      </section>

    </div>

  );
}