import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AdminState {
  isLoggedIn: boolean;
  adminEmail: string | null;
  login: (email: string, _password: string) => Promise<boolean>;
  logout: () => void;
}

/**
 * Admin auth state persisted to sessionStorage.
 * NOTE: In production, auth is validated server-side via the backend actor.
 * This store only tracks the UI auth state for the current session.
 */
export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      adminEmail: null,

      login: async (email: string, _password: string): Promise<boolean> => {
        // Actual auth happens server-side when calling admin methods.
        // We store the email for display purposes; real access control
        // is enforced by the backend canister.
        set({ isLoggedIn: true, adminEmail: email });
        return true;
      },

      logout: () => {
        set({ isLoggedIn: false, adminEmail: null });
      },
    }),
    {
      name: "quickkirana-admin",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
