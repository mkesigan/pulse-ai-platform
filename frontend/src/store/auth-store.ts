import { create } from "zustand";

interface AuthState {
  token: string | null;

  setToken: (
    token: string
  ) => void;

  logout: () => void;
}

export const useAuthStore =
  create<AuthState>((set) => ({
    token:
      typeof window !== "undefined"
        ? localStorage.getItem(
            "pulseai-token"
          )
        : null,

    setToken: (
      token
    ) => {
      if (
        typeof window !==
        "undefined"
      ) {
        localStorage.setItem(
          "pulseai-token",
          token
        );
      }

      set({
        token,
      });
    },

    logout: () => {
      if (
        typeof window !==
        "undefined"
      ) {
        localStorage.removeItem(
          "pulseai-token"
        );
      }

      set({
        token: null,
      });
    },
  }));