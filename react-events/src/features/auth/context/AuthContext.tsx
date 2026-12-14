import { createContext } from "react";
import type { LoginResponse, RegisterResponse } from "../types/auth";
import type { UseMutationResult } from "@tanstack/react-query";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";
import type { AxiosResponse } from "axios";

interface AuthContext {
  user: LoginResponse | null;
  isLoggedIn: boolean;
  isPending: boolean;
  login: UseMutationResult<LoginResponse, Error, LoginCredentials>;
  register: UseMutationResult<RegisterResponse, Error, RegisterCredentials>;
  logout: UseMutationResult<AxiosResponse, Error, void, unknown>;
}

export const AuthContext = createContext<AuthContext | null>(null);
