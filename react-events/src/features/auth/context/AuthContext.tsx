import { createContext } from "react";
import type { UserResponse } from "../types/auth";
import type { useLoginMutation } from "../hooks/useLoginMutation";
import type { useLogoutMutation } from "../hooks/useLogoutMutation";
import type { useRegisterMutation } from "../hooks/useRegisterMutation";

interface AuthContext {
  user: UserResponse | null | undefined;
  isPending: boolean;
  isError: boolean;
  loginMutation: ReturnType<typeof useLoginMutation>;
  registerMutation: ReturnType<typeof useRegisterMutation>;
  logoutMutation: ReturnType<typeof useLogoutMutation>;
}

export const AuthContext = createContext<AuthContext | null>(null);
