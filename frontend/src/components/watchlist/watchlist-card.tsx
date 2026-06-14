"use client";

interface Props {

  item: any;

  onDelete: (
    id: number
  ) => void;

}

export default function WatchlistCard({

  item,

  onDelete,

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
      hover:shadow-md
      transition-all
      duration-200
      p-5
      "

    >

      <div

        className="
        flex
        justify-between
        items-center
        "

      >

        <div>

          <h2

            className="
            text-xl
            font-bold
            text-slate-900
            dark:text-white
            "

          >

            {item.symbol}

          </h2>

          <p

            className="
            text-sm
            text-slate-500
            dark:text-slate-400
            mt-1
            "

          >

            Tracked by PulseAI

          </p>

        </div>

        <button

          onClick={() =>
            onDelete(
              item.id
            )
          }

          className="
          px-4
          py-2
          rounded-lg
          bg-red-100
          dark:bg-red-900/30
          text-red-600
          dark:text-red-300
          hover:bg-red-200
          dark:hover:bg-red-900/50
          transition
          "

        >

          Delete

        </button>

      </div>

    </div>

  );

}