import { useQuery } from "@tanstack/react-query";

import {getConversation,} from "@/services/conversations";

export function useConversation(
  id: number
) {

  return useQuery({

    queryKey: [
      "conversation",
      id,
    ],

    queryFn: () =>
      getConversation(
        id
      ),

    enabled:
      !!id,

  });

}