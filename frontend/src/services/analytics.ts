import { api }
from "@/lib/axios";

export const getSentimentTrend =
async () => {

  const response =
    await api.get(
      "/analytics/sentiment-trend"
    );

  return response.data;
};