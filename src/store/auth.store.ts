import { autenticate } from "@/actions";
import { create } from "zustand";
import { FormState } from "@/schemas/auth/login.schema";
import { LogOut } from "lucide-react";
type AuhtStatus =
  | "checking"
  | "authenticated"
  | "not-authenticated"
  | "pendind";

interface AuthState {
  user: string;
  message?: string;
  accessToken: string;
  refreshToken: string;
  status: AuhtStatus;
  setUser: (userName: string) => void;
  // checkAuthstatus: () => Promise<void>;
  loggin: (username: string, password: string) => Promise<void>;
  logout: () => void;
  // resetLogin: () => void;
}
const prevState: FormState = {
  success: false,
  message: "",
};
export const useAuthStore = create<AuthState>()((set, get) => ({
  user: "",
  message: undefined,
  accessToken: "",
  refreshToken: "",
  status: "pendind",

  setUser: (userName: string) => set({ user: userName }),
  loggin: async (username: string, password: string) => {
    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("password", password);

      const resp = await autenticate(prevState, formData);
      const jwtToken = "tu-jwt-token-generado-por-api-externa-12345";
      set({ accessToken: jwtToken, status: "authenticated" });
    } catch (error) {
      console.error("Error during login:", error);
      get().logout();
    }
  },
  logout: () => {
    set({ user: "", accessToken: "", status: "not-authenticated" });
  },
}));
