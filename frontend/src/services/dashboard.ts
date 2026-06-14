import { api } from "@/lib/axios";

export const getPulseScore =
  async () => {

    const response =
      await api.get(
        "/dashboard/pulse-score"
      );

    return response.data;
};

export const getReports =
  async () => {

    const response =
      await api.get(
        "/reports"
      );

    return response.data;
};

export const getAlerts =
  async () => {

    const response =
      await api.get(
        "/alerts"
      );

    return response.data;
};