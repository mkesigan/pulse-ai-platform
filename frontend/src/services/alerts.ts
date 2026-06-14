import { api } from "@/lib/axios";

export async function getAlerts() {
  const response = await api.get(
    "/alerts"
  );

  return response.data;
}