"use client";

import {useEffect,useState,useMemo,} from "react";
import { getAlerts } from "@/services/alerts";

export default function AlertsPage() {

  const [alerts, setAlerts] =
    useState<any[]>([]);

  useEffect(() => {

    loadAlerts();

  }, []);

  const [
    search,
    setSearch,
  ] = useState("");

  async function loadAlerts() {

    const data =
      await getAlerts();

    setAlerts(
      data
    );

  }

  const filteredAlerts =
    useMemo(() => {

      return alerts.filter(
        (alert: any) =>
          alert.symbol
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [
      alerts,
      search,
    ]);

  return (

    <div
      className="
      space-y-6
      "
    >

      <div>

        <h1
          className="
          text-4xl
          font-bold
          text-slate-900
          dark:text-white
          "
        >
          Alert Center
        </h1>

        <p
          className="
          text-slate-500
          dark:text-slate-400
          mt-2
          "
        >
          AI-generated market alerts and risk notifications.
        </p>

      </div>

      <div>

        <input

          type="text"

          placeholder="
      Search alerts by symbol...
      "

          value={search}

          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }

          className="
          w-full
          lg:w-96
          rounded-xl
          border
          border-slate-300
          dark:border-slate-600
          bg-white
          dark:bg-slate-800
          text-slate-900
          dark:text-white
          px-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-blue-500
          "

        />

      </div>


      <div
        className="
        grid
        gap-5
        "
      >

        {

          filteredAlerts.map(
            (
              alert
            ) => (

              <div

                key={
                  alert.id
                }

                className="
                bg-white
                dark:bg-slate-800
                rounded-2xl
                border
                border-slate-200
                dark:border-slate-700
                shadow-sm
                p-6
                hover:shadow-md
                transition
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
                      font-bold
                      text-xl
                      text-slate-900
                      dark:text-white
                      "
                    >
                      {alert.symbol}
                    </h2>

                    <p
                      className="
                      text-slate-500
                      dark:text-slate-400
                      text-sm
                      mt-1
                      "
                    >
                      {
                        new Date(
                          alert.created_at
                        ).toLocaleString()
                      }
                    </p>

                  </div>

                  <span
                    className="
                    bg-red-100
                    dark:bg-red-900/40
                    text-red-700
                    dark:text-red-300
                    px-4
                    py-1
                    rounded-full
                    text-sm
                    "
                  >
                    Alert
                  </span>

                </div>

                <p
                  className="
                  mt-5
                  text-slate-700
                  dark:text-slate-300
                  "
                >
                  {alert.message}
                </p>

              </div>

            )

          )

        }

      </div>

    </div>

  );

}