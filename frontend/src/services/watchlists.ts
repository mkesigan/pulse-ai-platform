import { api } from "@/lib/axios";

export const getWatchlists =
async () => {

  const response =
    await api.get(
      "/watchlists"
    );

  return response.data;
};

export const addWatchlist =
async (
    symbol: string
) => {

  const response =
    await api.post(
      "/watchlists",
      null,
      {
        params: {
          symbol
        }
      }
    );

  return response.data;
};

export const deleteWatchlist =
async (
    id: number
) => {

  await api.delete(
    `/watchlists/${id}`
  );
};