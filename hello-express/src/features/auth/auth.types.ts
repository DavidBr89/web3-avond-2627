export interface User {
  id: number;
  email: string;
  password: string;
  name?: string;
  role: "USER" | "ADMIN";
}

export interface UserCredential {
  email: string;
  password: string;
}
