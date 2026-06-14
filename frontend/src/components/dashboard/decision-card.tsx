interface Props {

  recommendation: string;

  risk: string;

}

export default function DecisionCard({

  recommendation,

  risk

}: Props) {

  return (

    <div
      className="
      border
      border-slate-200
      dark:border-slate-700
      bg-white
      dark:bg-slate-800
      rounded-xl
      p-6
      "
    >

      <h2
        className="
        text-xl
        font-bold
        mb-5
        text-slate-900
        dark:text-white
        "
      >
        AI Decision
      </h2>

      <div
        className="
        space-y-3
        "
      >

        <p
          className="
          text-slate-700
          dark:text-slate-300
          "
        >
          Recommendation:
          <strong
            className="
            ml-2
            text-blue-600
            dark:text-blue-400
            "
          >
            {recommendation}
          </strong>
        </p>

        <p
          className="
          text-slate-700
          dark:text-slate-300
          "
        >
          Risk Level:
          <strong
            className="
            ml-2
            text-emerald-600
            dark:text-emerald-400
            "
          >
            {risk}
          </strong>
        </p>

      </div>

    </div>

  );

}