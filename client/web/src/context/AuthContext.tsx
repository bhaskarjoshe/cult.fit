import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  isLoggedIn: boolean;
  token: string | null;
  userId: number | null;
  login: (payload: { token: string; userId: number }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      token: null,
      userId: null,
      login: ({ token, userId }) =>
        set(() => ({ isLoggedIn: true, token, userId })),
      logout: () => set(() => ({ isLoggedIn: false, token: null, userId: null })),
    }),
    {
      name: "auth", 
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ isLoggedIn: s.isLoggedIn, token: s.token, userId: s.userId }),
    }
  )
);
