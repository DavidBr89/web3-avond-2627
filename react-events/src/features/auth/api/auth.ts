import { expressApi } from "../../../shared/api/expressApi";
import type { LoginCredentials } from "../schemas/authSchema";

export const login = async (credentials: LoginCredentials) => {
  return await expressApi.post("/login", credentials);
};
