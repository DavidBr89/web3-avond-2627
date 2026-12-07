import { createContext } from "react";
import type { User } from "../types/auth";

interface AuthContext {
  user: User | null;
  isLoggedIn: boolean;
  login: () => Promise<void>;
  register: () => Promise<void>;
}

export const AuthContext = createContext<AuthContext | null>(null);
