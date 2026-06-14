import { api } from "@/lib/axios";

export async function globalSearch(
  query: string
) {

  const response =
    await api.get(
      "/search",
      {
        params: {
          query,
        },
      }
    );

  return response.data;

}