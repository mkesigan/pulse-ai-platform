"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;

  riskFilter: string;
  setRiskFilter: (
    value: string
  ) => void;

  recommendationFilter: string;
  setRecommendationFilter: (
    value: string
  ) => void;

  sortBy: string;
  setSortBy: (
    value: string
  ) => void;
}

export default function ReportFilterBar({

  search,

  setSearch,

}: Props) {

  return (

    <div
      className="
      bg-white
      dark:bg-slate-800
      rounded-2xl
      border
      border-slate-200
      dark:border-slate-700
      p-5
      shadow-sm
      transition-colors
      "
    >

      <input

        value={
          search
        }

        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }

        placeholder="
Search reports by symbol...
"

        className="
        w-full
        border
        border-slate-300
        dark:border-slate-600
        bg-white
        dark:bg-slate-900
        text-slate-900
        dark:text-white
        placeholder:text-slate-400
        dark:placeholder:text-slate-500
        rounded-xl
        px-4
        py-3
        outline-none
        focus:ring-2
        focus:ring-blue-500
        transition-colors
        "

      />

    </div>

  );

}