import { api } from "@/lib/axios";

export async function askAI(
  question: string
) {
  const response =
    await api.post(
      "/intelligence/chat",
      null,
      {
        params: {
          question,
        },
      }
    );

  return response.data;
}