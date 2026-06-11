import { create } from "zustand";
import { authApi } from "../api/client";
import type { User } from "../types";

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,

  login: async (email, password) => {
    set({ loading: true });
    const user = await authApi.login(email, password);

    sessionStorage.setItem("pos-auth",JSON.stringify({state: { user }}) )
    //console.log("Logged in user:", user);
    set({ user, loading: false });
  },
  logout: () => {
    sessionStorage.removeItem("pos-auth");
    set({ user: null });
  },
}));
