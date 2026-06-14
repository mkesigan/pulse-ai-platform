"use client";

import { useMemo, useState } from "react";

import {useWatchlists} from "@/hooks/use-watchlists";

import AddWatchlistForm from "@/components/watchlist/add-watchlist-form";

import WatchlistTable from "@/components/watchlist/watchlist-table";

import SearchBar from "@/components/ui/search-bar";

export default function WatchlistsPage() {

  const watchlists =
    useWatchlists();

  const [

    search,

    setSearch

  ] = useState("");

  const filteredWatchlist =

    useMemo(() => {

      return (

        watchlists.data || []

      ).filter(

        (
          item: any
        ) =>

          item.symbol
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )

      );

    },

    [

      watchlists.data,

      search

    ]

  );

  return (

    <div
      className="
      space-y-8
      "
    >

      {/* Header */}

      <div>

        <h1
          className="
          text-4xl
          font-bold
          text-slate-900
          dark:text-white
          "
        >
          Watchlists
        </h1>

        <p
          className="
          text-slate-500
          dark:text-slate-400
          mt-2
          "
        >
          Manage your tracked assets and AI monitored market symbols.
        </p>

      </div>

      {/* Add Symbol */}

      <AddWatchlistForm />

      {/* Search */}

      <SearchBar

        value={
          search
        }

        onChange={
          setSearch
        }

        placeholder="
        Search symbols...
        "

      />

      {/* Watchlist Table */}

      <WatchlistTable

        items={
          filteredWatchlist
        }

      />

    </div>

  );

}