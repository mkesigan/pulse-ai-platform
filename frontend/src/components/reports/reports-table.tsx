"use client";

import Link from "next/link";

interface Props {

  reports: any[];

}

export default function ReportsTable({

  reports,

}: Props) {

  return (

    <div
      className="
      bg-white
      dark:bg-slate-800
      border
      border-slate-200
      dark:border-slate-700
      rounded-2xl
      overflow-hidden
      shadow-sm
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
              px-5
              py-4
              text-slate-600
              dark:text-slate-300
              "
            >
              Symbol
            </th>

            <th
              className="
              text-left
              px-5
              py-4
              text-slate-600
              dark:text-slate-300
              "
            >
              Sentiment
            </th>

            <th
              className="
              text-left
              px-5
              py-4
              text-slate-600
              dark:text-slate-300
              "
            >
              Risk
            </th>

            <th
              className="
              text-left
              px-5
              py-4
              text-slate-600
              dark:text-slate-300
              "
            >
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {

            reports.length === 0

            ? (

              <tr>

                <td

                  colSpan={4}

                  className="
                  text-center
                  py-10
                  text-slate-500
                  dark:text-slate-400
                  "

                >

                  No reports available.

                </td>

              </tr>

            )

            : (

              reports.map(

                (
                  report: any
                ) => (

                  <tr

                    key={
                      report.id
                    }

                    className="
                    border-t
                    border-slate-200
                    dark:border-slate-700
                    hover:bg-slate-50
                    dark:hover:bg-slate-700
                    transition-colors
                    "

                  >

                    <td
                      className="
                      px-5
                      py-4
                      font-medium
                      text-slate-900
                      dark:text-white
                      "
                    >
                      {report.symbol}
                    </td>

                    <td
                      className="
                      px-5
                      py-4
                      text-slate-700
                      dark:text-slate-300
                      "
                    >
                      {report.sentiment_score}
                    </td>

                    <td
                      className="
                      px-5
                      py-4
                      text-slate-700
                      dark:text-slate-300
                      "
                    >
                      {report.risk_level}
                    </td>

                    <td
                      className="
                      px-5
                      py-4
                      "
                    >

                      <Link

                        href={
                          `/reports/${report.id}`
                        }

                        className="
                        text-blue-600
                        dark:text-blue-400
                        hover:underline
                        font-medium
                        "

                      >
                        View
                      </Link>

                    </td>

                  </tr>

                )

              )

            )

          }

        </tbody>

      </table>

    </div>

  );

}