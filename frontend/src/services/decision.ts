import { api } from "@/lib/axios";

export const getLatestDecision =
async () => {

  const response =
    await api.get(
      "/analytics/latest-decision"
    );

  return response.data;
};