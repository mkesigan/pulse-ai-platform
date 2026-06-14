import { useQuery }
from "@tanstack/react-query";

import {
  getAgentRuns
}
from "@/services/agent-runs";

export function useAgentRuns() {

  return useQuery({

    queryKey: [
      "agent-runs"
    ],

    queryFn:
      getAgentRuns,

    refetchInterval:
      1000 * 60,

  });

}