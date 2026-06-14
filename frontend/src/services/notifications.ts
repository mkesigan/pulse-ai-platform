import { api } from "@/lib/axios";

export const getNotifications =
async () => {

  const response =
    await api.get(
      "/notifications"
    );

  return response.data;

};

export const markNotificationRead =
async (
  id: number
) => {

  const response =
    await api.put(
      `/notifications/${id}/read`
    );

  return response.data;

};

export const markAllNotificationsRead =
async () => {

  const response =
    await api.put(
      "/notifications/read-all"
    );

  return response.data;

};