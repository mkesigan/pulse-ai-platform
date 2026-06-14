import { useQuery } from "@tanstack/react-query";

import {getSentimentTrend} from "@/services/analytics";

export function useSentimentTrend() {

 return useQuery({

  queryKey: [
   "sentiment-trend"
  ],

  queryFn:
   getSentimentTrend,

 });

}