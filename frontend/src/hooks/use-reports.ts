import { useQuery } from "@tanstack/react-query";

import {getReports,getReport} from "@/services/reports";


export function useReports() {

  return useQuery({

    queryKey: [
      "reports"
    ],

    queryFn:
      getReports

  });

}


export function useReport(
        id: string
) {

  return useQuery({

    queryKey: [
      "report",
      id
    ],

    queryFn: () =>
      getReport(
        id
      )

  });

}