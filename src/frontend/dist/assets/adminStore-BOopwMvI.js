import { aw as create, ax as persist, ay as createJSONStorage } from "./index-BR65HT2b.js";
const useAdminStore = create()(
  persist(
    (set) => ({
      isLoggedIn: false,
      adminEmail: null,
      login: async (email, _password) => {
        set({ isLoggedIn: true, adminEmail: email });
        return true;
      },
      logout: () => {
        set({ isLoggedIn: false, adminEmail: null });
      }
    }),
    {
      name: "quickkirana-admin",
      storage: createJSONStorage(() => sessionStorage)
    }
  )
);
export {
  useAdminStore as u
};
