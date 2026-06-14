"use client";

interface Props {
  data: any[];
}

export default function AgentRunsTable({
  data,
}: Props) {

  return (

    <div
      className="
      border
      border-slate-200
      dark:border-slate-700
      rounded-xl
      overflow-hidden
      bg-white
      dark:bg-slate-800
      "
    >

      <div
        className="
        overflow-x-auto
        "
      >

        <table
          className="
          w-full
          text-sm
          "
        >

          <thead
            className="
            bg-slate-50
            dark:bg-slate-900
            border-b
            border-slate-200
            dark:border-slate-700
            "
          >

            <tr>

              <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                Symbol
              </th>

              <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                Status
              </th>

              <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                News
              </th>

              <th className="text-left px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                Time (s)
              </th>

            </tr>

          </thead>

          <tbody>

            {
              data.length === 0
              ? (

                <tr>

                  <td
                    colSpan={4}
                    className="
                    text-center
                    py-8
                    text-slate-400
                    dark:text-slate-500
                    "
                  >
                    No agent runs found.
                  </td>

                </tr>

              )

              : (

                data.map(
                  (
                    run: any
                  ) => (

                    <tr

                      key={
                        run.id
                      }

                      className="
                      border-b
                      border-slate-100
                      dark:border-slate-700
                      hover:bg-slate-50
                      dark:hover:bg-slate-700
                      transition-colors
                      "

                    >

                      <td
                        className="
                        px-4
                        py-3
                        font-medium
                        text-slate-800
                        dark:text-white
                        "
                      >
                        {run.symbol}
                      </td>

                      <td className="px-4 py-3">

                        <span
                          className={
                            run.status === "SUCCESS"
                            ? "inline-flex items-center rounded-full bg-green-100 dark:bg-green-900/40 px-2 py-1 text-xs font-semibold text-green-700 dark:text-green-300"
                            : "inline-flex items-center rounded-full bg-red-100 dark:bg-red-900/40 px-2 py-1 text-xs font-semibold text-red-700 dark:text-red-300"
                          }
                        >
                          {run.status}
                        </span>

                      </td>

                      <td
                        className="
                        px-4
                        py-3
                        text-slate-700
                        dark:text-slate-300
                        "
                      >
                        {run.news_count}
                      </td>

                      <td
                        className="
                        px-4
                        py-3
                        text-slate-700
                        dark:text-slate-300
                        "
                      >
                        {
                          Number(
                            run.execution_time ?? 0
                          ).toFixed(2)
                        }
                      </td>

                    </tr>

                  )

                )

              )

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}