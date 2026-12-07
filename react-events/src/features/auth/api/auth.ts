import { expressApi } from "../../../shared/api/expressApi";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";
import type { LoginResponse, RegisterResponse } from "../types/auth";

export const loginRequest = async (credentials: LoginCredentials) => {
  const response = await expressApi.post<LoginResponse>(
    "/auth/login",
    credentials,
  );
  return response.data;
};

export const registerRequest = async (credentials: RegisterCredentials) => {
  const response = await expressApi.post<RegisterResponse>(
    "/auth/register",
    credentials,
  );
  return response.data;
};

export const verifyRequest = () => {
  return expressApi.get("/auth/verify");
};
