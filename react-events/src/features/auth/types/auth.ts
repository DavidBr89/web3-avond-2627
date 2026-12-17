export interface UserResponse {
  id: number;
  email: string;
  role: "USER" | "ADMIN";
}
