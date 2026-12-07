import { createContext } from "react";
import type { LoginResponse, RegisterResponse, User } from "../types/auth";
import type { UseMutationResult } from "@tanstack/react-query";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";

interface AuthContext {
  user: User | null;
  isLoggedIn: boolean;
  login: UseMutationResult<LoginResponse, Error, LoginCredentials>;
  register: UseMutationResult<RegisterResponse, Error, RegisterCredentials>;
}

export const AuthContext = createContext<AuthContext | null>(null);
