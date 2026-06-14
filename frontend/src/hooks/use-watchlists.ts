import { useQuery } from "@tanstack/react-query";

import { getWatchlists } from "@/services/watchlists";

export function useWatchlists() {

  return useQuery({

    queryKey: [
      "watchlists"
    ],

    queryFn:
      getWatchlists

  });

}