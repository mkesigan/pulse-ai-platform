"use client";

import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,

} from "recharts";

interface Props {

  data: any[];

}

export default function PulseChart({

  data

}: Props) {

  return (

    <div
      className="
      border
      border-slate-200
      dark:border-slate-700
      rounded-xl
      p-4
      bg-white
      dark:bg-slate-800
      "
    >

      <h2
        className="
        text-xl
        font-semibold
        mb-4
        text-slate-900
        dark:text-white
        "
      >
        Sentiment Trend
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart
          data={data}
        >

          <XAxis
            dataKey="symbol"
            tick={{
              fill: "#94a3b8",
            }}
          />

          <YAxis
            tick={{
              fill: "#94a3b8",
            }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="score"
            stroke="#2563eb"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}