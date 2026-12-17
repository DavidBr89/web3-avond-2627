import { isAxiosError } from "axios";
import { expressApi } from "../../../shared/api/expressApi";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";
import type { UserResponse } from "../types/auth";

export const loginRequest = async (credentials: LoginCredentials) => {
  return await expressApi.post<UserResponse>("/auth/login", credentials);
};

export const registerRequest = async (credentials: RegisterCredentials) => {
  return await expressApi.post<UserResponse>("/auth/register", credentials);
};

export const verifyRequest = async () => {
  try {
    const { data } = await expressApi.get<UserResponse>("/auth/verify");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
};

export const logoutRequest = async () => {
  return await expressApi.post("/auth/logout");
};
