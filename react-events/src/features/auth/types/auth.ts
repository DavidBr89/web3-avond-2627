export interface User {
  email: string;
  role: "USER" | "ADMIN";
}

export interface LoginResponse {
  id: number;
  email: string;
  name: string | null;
  role: "USER" | "ADMIN";
}

export interface RegisterResponse {
  id: number;
  email: string;
  name: string | null;
  role: "USER" | "ADMIN";
}
