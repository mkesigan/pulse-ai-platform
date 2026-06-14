import { api } from "@/lib/axios";


export const getReports =
async () => {

  const response =
    await api.get(
      "/reports"
    );

  return response.data;
};

export const getReport =
async (
    id: string
) => {

  const response =
    await api.get(
      `/reports/${id}`
    );

  return response.data;
};