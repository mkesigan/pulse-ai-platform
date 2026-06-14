import { useQuery } from "@tanstack/react-query";

import {getPulseScore,getReports,getAlerts} from "@/services/dashboard";

export function usePulseScore() {

  return useQuery({

    queryKey: [
      "pulse-score"
    ],

    queryFn:
      getPulseScore,

  });

}

export function useReports() {

  return useQuery({

    queryKey: [
      "reports"
    ],

    queryFn:
      getReports,

  });

}

export function useAlerts() {

  return useQuery({

    queryKey: [
      "alerts"
    ],

    queryFn:
      getAlerts,

    refetchInterval:
      1000 * 60,

  });

}