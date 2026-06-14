"use client";

import {useEffect,useState,useMemo,} from "react";
import { getAgentRuns } from "@/services/agent-runs";

export default function AgentRunsPage() {

  const [runs, setRuns] =
    useState<any[]>([]);

  useEffect(() => {

    loadRuns();

    const interval =
      setInterval(() => {

        loadRuns();

      }, 30000);

    return () =>
      clearInterval(
        interval
      );

  }, []);


  const [search, setSearch] =
    useState("");

  const [statusFilter,
    setStatusFilter] =
    useState("ALL");

  const filteredRuns =
    useMemo(() => {

      let data = [...runs];

      if (search) {

        data = data.filter(
          (run: any) =>
            run.symbol
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              )
        );

      }

      if (
        statusFilter !== "ALL"
      ) {

        data = data.filter(
          (run: any) => {

            if (
              statusFilter ===
              "SUCCESS"
            ) {

              return (
                run.status ===
                  "SUCCESS" ||
                run.status ===
                  "Completed"
              );

            }

            if (
              statusFilter ===
              "FAILED"
            ) {

              return (
                run.status ===
                  "FAILED"
              );

            }

            return true;

          }
        );

      }

      return data;

    }, [
      runs,
      search,
      statusFilter,
    ]);

  async function loadRuns() {

    const data =
      await getAgentRuns();

    setRuns(
      data
    );

  }

  return (

    <div
      className="
      space-y-6
      "
    >

      <div>

        <h1
          className="
          text-4xl
          font-bold
          text-slate-900
          dark:text-white
          "
        >
          Agent Execution Monitor
        </h1>

        <p
          className="
          text-slate-500
          dark:text-slate-400
          mt-2
          "
        >
          Monitor all autonomous AI agent executions.
        </p>

      </div>

      <div
        className="
        flex
        flex-col
        md:flex-row
        gap-4
        "
      >

        <input

          type="text"

          placeholder="
      Search by symbol...
      "

          value={search}

          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }

          className="
          flex-1
          rounded-xl
          border
          border-slate-300
          dark:border-slate-600
          bg-white
          dark:bg-slate-800
          text-slate-900
          dark:text-white
          px-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-blue-500
          "

        />

        <select

          value={
            statusFilter
          }

          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }

          className="
          rounded-xl
          border
          border-slate-300
          dark:border-slate-600
          bg-white
          dark:bg-slate-800
          text-slate-900
          dark:text-white
          px-4
          py-3
          "

        >

          <option value="ALL">
            All Status
          </option>

          <option value="SUCCESS">
            Success
          </option>

          <option value="FAILED">
            Failed
          </option>

        </select>

      </div>


      <div
        className="
        bg-white
        dark:bg-slate-800
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        shadow-sm
        overflow-hidden
        "
      >

        <table
          className="
          w-full
          "
        >

          <thead
            className="
            bg-slate-50
            dark:bg-slate-900
            "
          >

            <tr>

              <th
                className="
                text-left
                p-5
                text-slate-600
                dark:text-slate-300
                "
              >
                Symbol
              </th>

              <th
                className="
                text-left
                p-5
                text-slate-600
                dark:text-slate-300
                "
              >
                Status
              </th>

              <th
                className="
                text-left
                p-5
                text-slate-600
                dark:text-slate-300
                "
              >
                Created At
              </th>

            </tr>

          </thead>

          <tbody>

            {

              filteredRuns.map(
                (
                  run
                ) => (

                  <tr

                    key={
                      run.id
                    }

                    className="
                    border-t
                    border-slate-200
                    dark:border-slate-700
                    hover:bg-slate-50
                    dark:hover:bg-slate-700
                    transition
                    "

                  >

                    <td
                      className="
                      p-5
                      font-medium
                      text-slate-900
                      dark:text-white
                      "
                    >
                      {run.symbol}
                    </td>

                    <td
                      className="
                      p-5
                      "
                    >

                      <span
                        className={
                          run.status === "FAILED"
                            ? `
                              bg-red-100
                              dark:bg-red-900/40
                              text-red-700
                              dark:text-red-300
                              px-3
                              py-1
                              rounded-full
                              text-sm
                              `
                            : `
                              bg-green-100
                              dark:bg-green-900/40
                              text-green-700
                              dark:text-green-300
                              px-3
                              py-1
                              rounded-full
                              text-sm
                              `
                        }
                      >
                        {
                          run.status ??
                          "Completed"
                        }
                      </span>

                    </td>

                    <td
                      className="
                      p-5
                      text-slate-500
                      dark:text-slate-400
                      "
                    >
                      {
                        new Date(
                          run.created_at
                        ).toLocaleString()
                      }
                    </td>

                  </tr>

                )

              )

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}