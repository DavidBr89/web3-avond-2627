import { expressApi } from "../../../shared/api/expressApi";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";

export const loginRequest = async (credentials: LoginCredentials) => {
  return await expressApi.post("/login", credentials);
};

export const registerRequest = async (credentials: RegisterCredentials) => {
  return await expressApi.post("/register", credentials);
};

export const verifyRequest = async () => {
  return await expressApi.get("/verify");
};
