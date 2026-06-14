"use client";

import Link from "next/link";

import Badge from "@/components/ui/badge";

interface Props {

  report: any;

}

export default function ReportCard({

  report

}: Props) {

const badgeVariant =
  report.risk_level === "LOW"
    ? "success"
    : report.risk_level === "MEDIUM"
    ? "info"
    : report.risk_level === "HIGH"
    ? "warning"
    : "danger";
    
  return (

    <Link
      href={`/reports/${report.id}`}
    >

      <div

        className="
        bg-white
        dark:bg-slate-800
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-1
        transition-all
        duration-200
        p-6
        cursor-pointer
        "

      >

        <div
          className="
          flex
          justify-between
          items-start
          "
        >

          <div>

            <h2
              className="
              text-2xl
              font-bold
              text-slate-900
              dark:text-white
              "
            >
              {report.symbol}
            </h2>

            <p
              className="
              text-sm
              text-slate-500
              dark:text-slate-400
              mt-1
              "
            >
              AI Generated Intelligence Report
            </p>

          </div>

          <Badge
            variant={
              badgeVariant as any
            }
          >
            {report.risk_level}
          </Badge>

        </div>

        <div
          className="
          mt-5
          "
        >

          <p
            className="
            text-slate-700
            dark:text-slate-300
            line-clamp-3
            "
          >
            {report.summary}
          </p>

        </div>

        <div
          className="
          mt-5
          flex
          justify-between
          text-sm
          text-slate-500
          dark:text-slate-400
          "
        >

          <span>

            Sentiment:
            {" "}
            {report.sentiment_score}

          </span>

          <span>

            {report.recommendation}

          </span>

        </div>

      </div>

    </Link>

  );

}