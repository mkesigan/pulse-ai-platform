import { TrendingUp } from "lucide-react";

interface Props {

  title: string;

  value: string | number;

  subtitle?: string;

}

export default function KPICard({

  title,

  value,

  subtitle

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
      shadow-sm
      hover:shadow-lg
      hover:-translate-y-1
      transition-all
      duration-200
      p-6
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

          <p
            className="
            text-sm
            font-medium
            uppercase
            tracking-wide
            text-slate-500
            dark:text-slate-400
            "
          >
            {title}
          </p>

          <h2
            className="
            text-4xl
            font-bold
            mt-3
            text-slate-900
            dark:text-white
            "
          >
            {value}
          </h2>

          {

            subtitle && (

              <p
                className="
                text-sm
                text-slate-400
                dark:text-slate-500
                mt-2
                "
              >
                {subtitle}
              </p>

            )

          }

        </div>

        <div
          className="
          w-12
          h-12
          rounded-xl
          bg-blue-50
          dark:bg-slate-700
          flex
          items-center
          justify-center
          "
        >

          <TrendingUp
            className="
            text-blue-600
            dark:text-blue-400
            "
            size={22}
          />

        </div>

      </div>

    </div>

  );

}