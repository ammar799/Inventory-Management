import { create } from "zustand";
import { authApi } from "../api/client";
import type { User } from "../types";

import { persist } from "zustand/middleware";

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   loading: false,
//   login: async (email, password) => {
//     set({ loading: true });
//     const user = await authApi.login(email, password);
//     set({ user, loading: false });
//   },
//   logout: () => set({ user: null }),
// }));

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,

      login: async (email, password) => {
        set({ loading: true });

        const user = await authApi.login(email, password);

        set({
          user,
          loading: false,
        });
      },

      logout: () => {
        set({ user: null });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
