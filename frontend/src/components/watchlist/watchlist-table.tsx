"use client";

import {
  deleteWatchlist,
} from "@/services/watchlists";

import {
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

interface Props {

  items: any[];

}

export default function WatchlistTable({

  items,

}: Props) {

  const queryClient =
    useQueryClient();

  const remove =
    async (
      id: number
    ) => {

      try {

        await deleteWatchlist(
          id
        );

        toast.success(
          "Watchlist deleted."
        );

        await queryClient.invalidateQueries({

          queryKey: [
            "watchlists",
          ],

        });

      } catch (error) {

        console.error(
          "Delete failed:",
          error
        );

        toast.error(
          "Delete failed."
        );

      }

    };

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
      overflow-hidden
      transition-colors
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
              px-6
              py-4
              font-semibold
              text-slate-700
              dark:text-slate-300
              "

            >

              Symbol

            </th>

            <th

              className="
              text-right
              px-6
              py-4
              font-semibold
              text-slate-700
              dark:text-slate-300
              "

            >

              Action

            </th>

          </tr>

        </thead>

        <tbody>

          {

            items.length === 0

            ? (

              <tr>

                <td

                  colSpan={2}

                  className="
                  py-10
                  text-center
                  text-slate-500
                  dark:text-slate-400
                  "

                >

                  No watchlist symbols added.

                </td>

              </tr>

            )

            : (

              items.map(

                (
                  item: any
                ) => (

                  <tr

                    key={
                      item.id
                    }

                    className="
                    border-t
                    border-slate-200
                    dark:border-slate-700
                    hover:bg-slate-50
                    dark:hover:bg-slate-700
                    transition
                    "

                  >

                    <td

                      className="
                      px-6
                      py-4
                      font-medium
                      text-slate-900
                      dark:text-white
                      "

                    >

                      {item.symbol}

                    </td>

                    <td

                      className="
                      px-6
                      py-4
                      text-right
                      "

                    >

                      <button

                        onClick={() =>
                          remove(
                            item.id
                          )
                        }

                        className="
                        bg-red-100
                        dark:bg-red-900/30
                        hover:bg-red-200
                        dark:hover:bg-red-900/50
                        text-red-600
                        dark:text-red-300
                        px-4
                        py-2
                        rounded-lg
                        transition
                        "

                      >

                        Delete

                      </button>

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