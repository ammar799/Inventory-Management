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

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,

      login: async (email, password) => {
        const user = await authApi.login(email, password);
        set({ user });
      },

      logout: () => {
        localStorage.removeItem("pos-token");
        set({ user: null });
      },
    }),
    {
      name: "pos-auth",
    }
  )
);


// export const useAuthStore = create<AuthState>((set) => ({
//   user: JSON.parse(sessionStorage.getItem("pos-auth") || '{"state":{"user":null}}').state.user,
//   loading: false,

//   login: async (email, password) => {
//     set({ loading: true });
//     try {
//       const user = await authApi.login(email, password);
//       if (user?.token) localStorage.setItem("pos-token", user.token);
//       set({ user, loading: false });
//     } catch (err) {
//       set({ loading: false });
//       throw err;
//     }
//   },

//   logout: () => {
//     authApi.logout();
//     set({ user: null });
//   },
// }));
