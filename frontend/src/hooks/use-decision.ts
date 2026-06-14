import { useQuery } from "@tanstack/react-query";

import {getLatestDecision} from "@/services/decision";

export function useDecision() {

  return useQuery({

    queryKey: [
      "decision"
    ],

    queryFn:
      getLatestDecision

  });

}