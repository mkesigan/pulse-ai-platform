"use client";

import { useParams } from "next/navigation";

import { useReport } from "@/hooks/use-reports";

import {FileText,FileSpreadsheet} from "lucide-react";

import {exportReportPDF,exportReportCSV} from "@/services/report-export";
import PageLoader from "@/components/ui/page-loader";

export default function ReportDetailPage() {

  const params =
    useParams();

  const report =
    useReport(
      params.id as string
    );

  if (
    report.isLoading
  ) {

    return (
      <div>
        <PageLoader />
      </div>
    );

  }

  const data =
    report.data;

  const handleExportPDF =
    async () => {

      if (!data)
        return;

      await exportReportPDF(
        data
      );

    };

  const handleExportCSV =
    async () => {

      if (!data)
        return;

      await exportReportCSV(
        data
      );

    };

  return (

    <div
      className="
      max-w-6xl
      mx-auto
      space-y-6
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
            text-3xl
            font-bold
            text-slate-900
            dark:text-white
            "
          >
            {data.symbol}
            {" "}
            Intelligence Report
          </h1>

          <p
            className="
            text-slate-500
            dark:text-slate-400
            mt-2
            "
          >
            AI-generated investment intelligence report.
          </p>

        </div>

        {/* Export Buttons */}

        <div
          className="
          flex
          gap-3
          "
        >

          <button

            onClick={
              handleExportPDF
            }

            className="
            flex
            items-center
            gap-2
            bg-red-600
            hover:bg-red-700
            text-white
            px-5
            py-2
            rounded-xl
            transition
            "

          >

            <FileText
              size={18}
            />

            PDF

          </button>

          <button

            onClick={
              handleExportCSV
            }

            className="
            flex
            items-center
            gap-2
            bg-green-600
            hover:bg-green-700
            text-white
            px-5
            py-2
            rounded-xl
            transition
            "

          >

            <FileSpreadsheet
              size={18}
            />

            CSV

          </button>

        </div>

      </div>

      {/* AI Summary */}

      <div
        className="
        bg-white
        dark:bg-slate-800
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        shadow-sm
        p-8
        transition-colors
        "
      >

        <h2
          className="
          text-xl
          font-bold
          mb-4
          text-slate-900
          dark:text-white
          "
        >
          AI Summary
        </h2>

        <p
          className="
          leading-8
          text-slate-700
          dark:text-slate-300
          "
        >
          {data.summary}
        </p>

      </div>

      {/* Analytics Cards */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        "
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
          p-6
          transition-colors
          "
        >

          <h3
            className="
            text-sm
            text-slate-500
            dark:text-slate-400
            "
          >
            Sentiment Score
          </h3>

          <p
            className="
            text-2xl
            font-bold
            mt-2
            text-slate-900
            dark:text-white
            "
          >
            {data.sentiment_score}
          </p>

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
          p-6
          transition-colors
          "
        >

          <h3
            className="
            text-sm
            text-slate-500
            dark:text-slate-400
            "
          >
            Risk Level
          </h3>

          <p
            className="
            text-2xl
            font-bold
            mt-2
            text-slate-900
            dark:text-white
            "
          >
            {data.risk_level}
          </p>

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
          p-6
          transition-colors
          "
        >

          <h3
            className="
            text-sm
            text-slate-500
            dark:text-slate-400
            "
          >
            Recommendation
          </h3>

          <p
            className="
            text-2xl
            font-bold
            mt-2
            text-slate-900
            dark:text-white
            "
          >
            {data.recommendation}
          </p>

        </div>

      </div>

    </div>

  );

}