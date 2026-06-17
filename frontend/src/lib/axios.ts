import axios from "axios";

export const api = axios.create({

  baseURL:
    process.env
      .NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000/api/v1",

});

api.interceptors.request.use(

  (config) => {

    const token =
      typeof window !== "undefined"
        ? localStorage.getItem(
            "pulseai-token"
          )
        : null;

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(
      error
    );

  }

);