import { expressApi } from "../../../shared/api/expressApi";
import type {
  LoginCredentials,
  RegisterCredentials,
} from "../schemas/authSchema";

export const loginRequest = (credentials: LoginCredentials) => {
  return expressApi.post("/login", credentials);
};

export const registerRequest = (credentials: RegisterCredentials) => {
  return expressApi.post("/register", credentials);
};

export const verifyRequest = () => {
  return expressApi.get("/verify");
};
