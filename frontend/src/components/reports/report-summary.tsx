"use client";

interface Props {

  total: number;

}

export default function ReportSummary({

  total,

}: Props) {

  return (

    <div
      className="
      bg-gradient-to-r
      from-indigo-600
      to-blue-600
      rounded-2xl
      p-6
      shadow-sm
      "
    >

      <h2
        className="
        text-2xl
        font-bold
        text-white
        "
      >
        AI Report Analytics
      </h2>

      <p
        className="
        mt-2
        text-blue-100
        "
      >
        Total Reports Generated:
        {" "}
        <span
          className="
          font-semibold
          "
        >
          {total}
        </span>
      </p>

    </div>

  );

}