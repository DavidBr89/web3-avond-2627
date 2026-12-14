import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(1).max(100),
  //   number: z.coerce.number<string>(),
});

export const registerSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8).max(100),
});

export type LoginInput = z.input<typeof loginSchema>;
// export type LoginOutput = z.output<typeof loginSchema>;
export type LoginOutput = z.infer<typeof loginSchema>;

export type RegisterInput = z.infer<typeof registerSchema>;
