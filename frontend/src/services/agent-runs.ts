import { api } from "@/lib/axios";

export const getAgentRuns =
async () => {

  const response =
    await api.get(
      "/agent-runs"
    );

  return response.data;
};