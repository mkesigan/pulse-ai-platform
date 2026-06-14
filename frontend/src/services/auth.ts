import { api } from "@/lib/axios";

export async function loginUser(
  email: string,
  password: string
) {
  const response = await api.post(
    "/auth/login",
    {
      email,
      password,
    }
  );

  return response.data;
}


export async function registerUser(
  email: string,
  password: string
) {

  const response =
    await api.post(
      "/auth/register",
      {
        email,
        password
      }
    );

  return response.data;
}