"use client";

import { useState } from "react";

import {
  addWatchlist,
} from "@/services/watchlists";

import {
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

export default function AddWatchlistForm() {

  const [
    symbol,
    setSymbol,
  ] = useState("");

  const queryClient =
    useQueryClient();

  const [
    loading,
    setLoading,
  ] = useState(
    false
  );

  const handleSubmit =
    async () => {

      if (
        !symbol.trim()
      ) {

        toast.error(
          "Please enter a symbol."
        );

        return;

      }

      try {

        setLoading(
          true
        );

        await addWatchlist(
          symbol.toUpperCase()
        );

        toast.success(
          "Watchlist added."
        );

        setSymbol("");

        await queryClient.invalidateQueries({

          queryKey: [
            "watchlists",
          ],

        });

      } catch (error) {

        console.error(
          "Failed to add watchlist:",
          error
        );

        toast.error(
          "Failed to add watchlist."
        );

      } finally {

        setLoading(
          false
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
      p-6
      transition-colors
      "

    >

      <div

        className="
        flex
        flex-col
        md:flex-row
        gap-4
        "

      >

        <input

          value={
            symbol
          }

          onChange={(e) =>
            setSymbol(
              e.target.value.toUpperCase()
            )
          }

          placeholder="Enter Symbol (NVDA, TSLA, BTC)"

          disabled={
            loading
          }

          className="
          flex-1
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
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          transition-colors
          disabled:opacity-60
          "

        />

        <button

          onClick={
            handleSubmit
          }

          disabled={
            loading
          }

          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          py-3
          rounded-xl
          transition
          disabled:opacity-60
          disabled:cursor-not-allowed
          "

        >

          {

            loading

            ? "Adding..."

            : "+ Add Symbol"

          }

        </button>

      </div>

    </div>

  );

}