import { api } from "@/lib/axios";

export async function getConversations() {

  const response =
    await api.get(
      "/conversations"
    );

  return response.data;
}

export async function getConversation(
  id: number
) {

  const response =
    await api.get(
      `/conversations/${id}`
    );

  return response.data;
}

export async function deleteConversation(
  id: number
) {

  await api.delete(
    `/conversations/${id}`
  );

}

export async function deleteAllConversations() {

  await api.delete(
    "/conversations"
  );

}